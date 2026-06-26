import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";
const statePath = join(root, "data", "runtime-state.json");

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

const defaultState = {
  version: 1,
  sent_actions: [],
  reply_syncs: [],
  last_sync_at: "",
  connector_health: {
    connected: false,
    connector_label: "Connector offline"
  }
};

const replyHierarchy = [
  { reply_status: "interview_scheduled", priority: 1, next_action: "Confirm the interview time and prepare." },
  { reply_status: "positive_interest", priority: 2, next_action: "Respond quickly and continue the conversation." },
  { reply_status: "needs_info", priority: 3, next_action: "Answer questions and attach the requested material." },
  { reply_status: "out_of_office", priority: 4, next_action: "Schedule a follow-up after the return date." },
  { reply_status: "no_reply", priority: 5, next_action: "Queue a polite follow-up after the waiting window." },
  { reply_status: "rejected", priority: 6, next_action: "Archive and stop outreach unless a new opening appears." }
];

let cachedToken = {
  accessToken: "",
  expiresAt: 0
};

createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || `${host}:${port}`}`);
  if (url.pathname.startsWith("/api/")) {
    await handleApi(req, res, url);
    return;
  }

  const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
  const filePath = normalize(join(root, pathname));
  if (!filePath.startsWith(root)) {
    sendText(res, 403, "Forbidden");
    return;
  }

  try {
    const body = await readFile(filePath);
    res.writeHead(200, { "content-type": types[extname(filePath)] || "application/octet-stream" });
    res.end(body);
  } catch {
    sendText(res, 404, "Not found");
  }
}).listen(port, host, () => {
  console.log(`Mark Career Engine running at http://${host}:${port}`);
});

async function handleApi(req, res, url) {
  try {
    if (req.method === "GET" && url.pathname === "/api/health") {
      const state = await loadState();
      sendJson(res, 200, buildHealth(state));
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/state") {
      sendJson(res, 200, await loadState());
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/send") {
      const payload = await readJson(req);
      const result = await sendThroughConnector(payload);
      const state = await loadState();
      state.sent_actions.unshift(result.record);
      await saveState(state);
      sendJson(res, 200, result.response);
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/replies/sync") {
      const state = await loadState();
      const result = await syncReplies(state);
      state.last_sync_at = result.synced_at;
      state.reply_syncs.unshift({
        synced_at: result.synced_at,
        tracked: result.replies.length,
        summary: result.summary
      });
      state.sent_actions = mergeReplyState(state.sent_actions, result.replies, result.synced_at);
      await saveState(state);
      sendJson(res, 200, result);
      return;
    }

    sendText(res, 404, "Not found");
  } catch (error) {
    sendJson(res, 500, {
      ok: false,
      error: error.message || "Unexpected server error"
    });
  }
}

function buildHealth(state) {
  const connectorEnabled = process.env.MCE_SEND_CONNECTOR || "disabled";
  const liveSendAllowed = String(process.env.MCE_ALLOW_LIVE_SEND || "false").toLowerCase() === "true";
  const configured = Boolean(
    (process.env.MCE_GMAIL_ACCESS_TOKEN || process.env.MCE_GMAIL_REFRESH_TOKEN) &&
    process.env.MCE_GMAIL_SENDER_EMAIL
  );
  return {
    ok: true,
    connected: connectorEnabled === "gmail_api" && configured && liveSendAllowed,
    connector_label: connectorEnabled === "gmail_api" ? "Gmail API" : "Connector offline",
    reply_tracking_enabled: connectorEnabled === "gmail_api" && configured && liveSendAllowed,
    live_send_allowed: liveSendAllowed,
    last_sync_at: state.last_sync_at || "",
    sent_count: state.sent_actions.length,
    reply_sync_count: state.reply_syncs.length,
    reply_hierarchy: replyHierarchy
  };
}

async function sendThroughConnector(payload) {
  const connector = process.env.MCE_SEND_CONNECTOR || "disabled";
  const liveSendAllowed = String(process.env.MCE_ALLOW_LIVE_SEND || "false").toLowerCase() === "true";
  if (connector !== "gmail_api") {
    throw new Error("Live Gmail connector is disabled. Set MCE_SEND_CONNECTOR=gmail_api to enable sends.");
  }
  if (!liveSendAllowed) {
    throw new Error("Live Gmail sending is locked. Set MCE_ALLOW_LIVE_SEND=true only after final verification.");
  }
  const mode = payload.send_mode || "gmail_send";
  const recipient = cleanEmail(payload.recipient);
  if (!recipient) {
    throw new Error("Recipient email is required.");
  }
  const subject = String(payload.subject || "").trim();
  const body = String(payload.body || "").trim();
  if (!subject || !body) {
    throw new Error("Subject and body are required.");
  }
  const raw = buildRfc822Message({
    from: process.env.MCE_GMAIL_SENDER_EMAIL,
    to: recipient,
    subject,
    body,
    jobId: payload.job_id,
    actionId: payload.action_id,
    cycleId: payload.cycle_id
  });

  if (mode === "gmail_draft") {
    const draft = await gmailApiRequest("/gmail/v1/users/me/drafts", {
      method: "POST",
      body: {
        message: {
          raw
        }
      }
    });
    const draftId = draft.id || "";
    const threadId = draft.message?.threadId || "";
    const messageId = draft.message?.id || "";
    return {
      response: {
        ok: true,
        provider: "gmail",
        provider_label: "Gmail API",
        mode,
        draftId,
        threadId,
        messageId,
        draftUrl: draftId ? `https://mail.google.com/mail/u/0/#drafts?compose=${draftId}` : "",
        sentAt: new Date().toISOString()
      },
      record: {
        job_id: payload.job_id,
        action_id: payload.action_id,
        cycle_id: payload.cycle_id,
        company: payload.company,
        role: payload.role,
        recipient,
        subject,
        body,
        provider: "gmail",
        provider_label: "Gmail API",
        mode,
        draftId,
        threadId,
        messageId,
        sent_at: "",
        created_at: new Date().toISOString(),
        reply_status: "",
        reply_priority: "",
        reply_next_action: ""
      }
    };
  }

  const sent = await gmailApiRequest("/gmail/v1/users/me/messages/send", {
    method: "POST",
    body: {
      raw
    }
  });
  const sentAt = new Date().toISOString();
  return {
    response: {
      ok: true,
      provider: "gmail",
      provider_label: "Gmail API",
      mode,
      threadId: sent.threadId || "",
      messageId: sent.id || "",
      webUrl: sent.threadId ? `https://mail.google.com/mail/u/0/#inbox/${sent.threadId}` : "",
      sentAt
    },
    record: {
      job_id: payload.job_id,
      action_id: payload.action_id,
      cycle_id: payload.cycle_id,
      company: payload.company,
      role: payload.role,
      recipient,
      subject,
      body,
      provider: "gmail",
      provider_label: "Gmail API",
      mode,
      threadId: sent.threadId || "",
      messageId: sent.id || "",
      sent_at: sentAt,
      created_at: sentAt,
      reply_status: "",
      reply_priority: "",
      reply_next_action: ""
    }
  };
}

async function syncReplies(state) {
  const connector = process.env.MCE_SEND_CONNECTOR || "disabled";
  if (connector !== "gmail_api") {
    return {
      ok: true,
      synced_at: new Date().toISOString(),
      tracked: 0,
      replies: [],
      summary: "Reply sync skipped because the live Gmail connector is disabled."
    };
  }

  const senderEmail = cleanEmail(process.env.MCE_GMAIL_SENDER_EMAIL);
  const now = new Date();
  const replies = [];

  for (const record of state.sent_actions) {
    if (record.provider !== "gmail" || !record.threadId) continue;
    const thread = await gmailApiRequest(`/gmail/v1/users/me/threads/${encodeURIComponent(record.threadId)}`, {
      method: "GET",
      query: { format: "full" }
    });
    const threadMessages = Array.isArray(thread.messages) ? thread.messages : [];
    const reply = classifyThreadReply(threadMessages, record, senderEmail, now);
    if (reply) replies.push(reply);
  }

  return {
    ok: true,
    synced_at: now.toISOString(),
    tracked: replies.length,
    replies,
    summary: buildReplySummary(replies)
  };
}

function classifyThreadReply(messages, record, senderEmail, now) {
  const sentAtMs = record.sent_at ? new Date(record.sent_at).getTime() : 0;
  const externalMessages = messages
    .map((message) => normalizeThreadMessage(message))
    .filter((message) => message.internalDateMs > sentAtMs && message.from && normalizeEmail(message.from) !== normalizeEmail(senderEmail))
    .sort((a, b) => a.internalDateMs - b.internalDateMs);

  if (!externalMessages.length) {
    const ageHours = sentAtMs ? (now.getTime() - sentAtMs) / 36e5 : 0;
    if (ageHours < 48) return null;
    return buildReplyRecord({
      record,
      replyStatus: "no_reply",
      replyPriority: 5,
      nextAction: replyHierarchy[4].next_action,
      replyText: "No external reply captured yet.",
      replyTimestamp: now.toISOString(),
      auditOutcome: "REPLY_SYNC_NO_REPLY"
    });
  }

  const latest = externalMessages[externalMessages.length - 1];
  const classification = classifyReplyText(`${latest.subject} ${latest.text}`);
  const hierarchy = replyHierarchy.find((item) => item.reply_status === classification.reply_status) || replyHierarchy[4];
  return buildReplyRecord({
    record,
    replyStatus: hierarchy.reply_status,
    replyPriority: hierarchy.priority,
    nextAction: hierarchy.next_action,
    replyText: latest.text,
    replyTimestamp: latest.internalDate,
    auditOutcome: `REPLY_SYNC_${hierarchy.reply_status.toUpperCase()}`
  });
}

function buildReplyRecord({ record, replyStatus, replyPriority, nextAction, replyText, replyTimestamp, auditOutcome }) {
  return {
    job_id: record.job_id,
    action_id: record.action_id,
    company: record.company,
    job_title: record.role,
    recipient: record.recipient,
    thread_id: record.threadId || "",
    message_id: record.messageId || "",
    reply_status: replyStatus,
    reply_priority: replyPriority,
    next_operator_action: nextAction,
    reply_summary: replyText.slice(0, 240),
    reply_timestamp: replyTimestamp,
    audit_outcome: auditOutcome,
    score: "",
    sent_at: record.sent_at || ""
  };
}

function buildReplySummary(replies) {
  if (!replies.length) return "No eligible replies found.";
  const counts = replies.reduce((accumulator, reply) => {
    accumulator[reply.reply_status] = (accumulator[reply.reply_status] || 0) + 1;
    return accumulator;
  }, {});
  const parts = Object.entries(counts).map(([status, count]) => `${status}: ${count}`);
  return `Reply sync complete. ${parts.join(", ")}`;
}

function classifyReplyText(text) {
  const value = String(text || "").toLowerCase();
  if (/(interview|schedule a call|calendar|availability|meet with|screening call)/.test(value)) {
    return { reply_status: "interview_scheduled" };
  }
  if (/(interested|move forward|next step|learn more|thanks for reaching out|sounds good|would like to chat)/.test(value)) {
    return { reply_status: "positive_interest" };
  }
  if (/(could you|please send|need more info|portfolio|references|salary|compensation|availability|resume)/.test(value)) {
    return { reply_status: "needs_info" };
  }
  if (/(out of office|ooo|away until|back on|returning)/.test(value)) {
    return { reply_status: "out_of_office" };
  }
  if (/(not a fit|no longer|rejected|declined|unfortunately|not moving forward)/.test(value)) {
    return { reply_status: "rejected" };
  }
  return { reply_status: "positive_interest" };
}

function normalizeThreadMessage(message) {
  const headers = message.payload?.headers || [];
  return {
    id: message.id || "",
    internalDateMs: Number(message.internalDate || 0),
    internalDate: new Date(Number(message.internalDate || 0)).toISOString(),
    from: getHeader(headers, "From"),
    subject: getHeader(headers, "Subject"),
    text: extractMessageText(message.payload)
  };
}

function extractMessageText(payload) {
  if (!payload) return "";
  if (payload.mimeType === "text/plain" && payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }
  if (payload.parts?.length) {
    for (const part of payload.parts) {
      const text = extractMessageText(part);
      if (text) return text;
    }
  }
  if (payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }
  return "";
}

function getHeader(headers, name) {
  const target = String(name).toLowerCase();
  const header = headers.find((item) => String(item.name || "").toLowerCase() === target);
  return header?.value || "";
}

function buildRfc822Message({ from, to, subject, body, jobId, actionId, cycleId }) {
  const lines = [
    `From: ${from}`,
    `To: ${to}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    `X-MCE-Job-Id: ${jobId}`,
    `X-MCE-Action-Id: ${actionId}`,
    `X-MCE-Cycle-Id: ${cycleId}`,
    "",
    body
  ];
  return encodeBase64Url(lines.join("\r\n"));
}

async function gmailApiRequest(pathname, { method = "GET", body, query } = {}) {
  const accessToken = await getGmailAccessToken();
  if (!accessToken) {
    throw new Error("Missing Gmail access token. Set MCE_GMAIL_ACCESS_TOKEN or refresh token credentials.");
  }
  const url = new URL(`https://gmail.googleapis.com${pathname}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
    }
  }
  const response = await fetch(url, {
    method,
    headers: {
      authorization: `Bearer ${accessToken}`,
      "content-type": "application/json"
    },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Gmail API request failed (${response.status}): ${text}`);
  }
  return response.json();
}

async function getGmailAccessToken() {
  const directToken = process.env.MCE_GMAIL_ACCESS_TOKEN || "";
  if (directToken) return directToken;

  const refreshToken = process.env.MCE_GMAIL_REFRESH_TOKEN || "";
  const clientId = process.env.MCE_GMAIL_CLIENT_ID || "";
  const clientSecret = process.env.MCE_GMAIL_CLIENT_SECRET || "";
  if (!refreshToken || !clientId || !clientSecret) return "";

  const now = Date.now();
  if (cachedToken.accessToken && cachedToken.expiresAt - 60_000 > now) {
    return cachedToken.accessToken;
  }

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: "refresh_token"
  });
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded"
    },
    body
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Token refresh failed (${response.status}): ${text}`);
  }
  const data = await response.json();
  cachedToken = {
    accessToken: data.access_token || "",
    expiresAt: now + Number(data.expires_in || 0) * 1000
  };
  return cachedToken.accessToken;
}

function mergeReplyState(sentActions, replies, syncedAt) {
  const replyByActionId = new Map(replies.map((reply) => [reply.action_id, reply]));
  return sentActions.map((record) => {
    const reply = replyByActionId.get(record.action_id);
    if (!reply) return record;
    return {
      ...record,
      reply_status: reply.reply_status,
      reply_priority: reply.reply_priority,
      reply_next_action: reply.next_operator_action,
      reply_summary: reply.reply_summary,
      last_reply_at: reply.reply_timestamp,
      last_synced_at: syncedAt
    };
  });
}

async function loadState() {
  try {
    const body = await readFile(statePath, "utf8");
    return { ...defaultState, ...JSON.parse(body) };
  } catch {
    return structuredClone(defaultState);
  }
}

async function saveState(state) {
  await mkdir(dirname(statePath), { recursive: true });
  await writeFile(statePath, JSON.stringify(state, null, 2), "utf8");
}

async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function sendText(res, status, payload) {
  res.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
  res.end(payload);
}

function encodeBase64Url(value) {
  return Buffer.from(value, "utf8").toString("base64url");
}

function decodeBase64Url(value) {
  return Buffer.from(String(value).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
}

function cleanEmail(value) {
  return String(value || "").trim().replace(/^mailto:/i, "").replace(/[<>]/g, "");
}

function normalizeEmail(value) {
  return cleanEmail(value).toLowerCase();
}
