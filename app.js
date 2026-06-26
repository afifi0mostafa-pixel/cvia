const candidateProfile = {
  candidate_id: "mark_antony_maged_v1",
  full_name: "Mark Antony Maged",
  email: "markantony03@icloud.com",
  phone: "01227759330",
  linkedin: "https://www.linkedin.com/in/mark-antony-maged-069162419/",
  target_location: { city: "Tampa", state: "Florida", country: "USA" },
  citizenship: { country: "United States", work_authorization: "US citizen" },
  education: {
    university: "AASTMT",
    major: "Business Information Systems",
    graduation_year: 2028,
    gpa: 3.2
  },
  target_roles: [
    "Business Analyst Intern",
    "Data Analyst Intern",
    "Reporting Analyst Intern",
    "Operations Intern",
    "Business Intelligence Intern",
    "Banking / Financial Operations Intern",
    "Administrative / Office Intern",
    "Entry-Level Analyst"
  ],
  target_locations: ["Tampa, Florida", "Florida", "Remote US"],
  skills: [
    "Business analysis",
    "Data analysis",
    "SQL",
    "Excel",
    "Google Sheets",
    "Reporting",
    "Research",
    "Presentation"
  ],
  application_rules: {
    prefer_internships: true,
    prefer_entry_level: true,
    avoid_senior_roles: true,
    avoid_roles_requiring_3_plus_years_experience: true,
    prefer_us_roles: true
  },
  cv_variants: ["general_analyst_cv", "data_analyst_cv", "operations_admin_cv"]
};

const sampleJobs = [
  {
    source: "sample",
    source_type: "manual_seed",
    job_title: "Business Analyst Intern",
    company: "Tampa Bay Finance Group",
    location: "Tampa, FL",
    url: "https://example.com/tampa-business-analyst-intern",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: true,
    raw_job_description: "Summer internship supporting operations reporting, requirements gathering, Excel dashboards, and process documentation for a financial operations team.",
    raw_requirements: "Business or information systems student. Excel, SQL basics, presentation skills, research, attention to detail. No prior full-time experience required."
  },
  {
    source: "sample",
    source_type: "manual_seed",
    job_title: "Junior Data Analyst Intern",
    company: "Florida Health Insights",
    location: "Remote, US",
    url: "https://example.com/remote-data-analyst-intern",
    employment_type: "Internship",
    remote_flag: true,
    easy_apply_flag: true,
    raw_job_description: "Analyze operational datasets, build weekly reporting, clean spreadsheets, and present findings to managers.",
    raw_requirements: "SQL, Excel or Google Sheets, reporting, data analysis, currently enrolled in business analytics, information systems, or related program."
  },
  {
    source: "sample",
    source_type: "manual_seed",
    job_title: "Operations Administrative Intern",
    company: "Suncoast Logistics",
    location: "Clearwater, Florida",
    url: "https://example.com/ops-admin-intern",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: false,
    raw_job_description: "Help coordinate office workflows, research vendors, maintain dashboards, prepare slide summaries, and document operating procedures.",
    raw_requirements: "Strong Excel, research, communication, presentation, organization, and interest in operations."
  },
  {
    source: "sample",
    source_type: "manual_seed",
    job_title: "Senior Business Intelligence Manager",
    company: "Enterprise Retail Analytics",
    location: "Orlando, FL",
    url: "https://example.com/senior-bi-manager",
    employment_type: "Full-time",
    remote_flag: false,
    easy_apply_flag: false,
    raw_job_description: "Lead BI roadmap, manage analysts, own executive reporting, and partner with data engineering.",
    raw_requirements: "7+ years experience, Tableau, Power BI, people management, advanced SQL, data warehouse architecture."
  },
  {
    source: "sample",
    source_type: "manual_seed",
    job_title: "Banking Operations Intern",
    company: "Gulf Coast Credit Union",
    location: "Tampa, Florida",
    url: "https://example.com/banking-ops-intern",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: true,
    raw_job_description: "Support deposit operations, reconcile reports, research member issues, and prepare weekly spreadsheet summaries.",
    raw_requirements: "Business student, Excel, research, reporting, professionalism, US work authorization."
  },
  {
    source: "sample",
    source_type: "manual_seed",
    job_title: "Marketing Content Creator",
    company: "Beachfront Media",
    location: "Miami, FL",
    url: "https://example.com/content-creator",
    employment_type: "Part-time",
    remote_flag: false,
    easy_apply_flag: true,
    raw_job_description: "Create short-form social media campaigns and edit videos for consumer brands.",
    raw_requirements: "Video editing, copywriting, social media portfolio, Adobe Premiere."
  }
];

const searchSeedJobs = [
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Reporting Analyst Intern",
    company: "BayCare Operations Analytics",
    location: "Tampa, Florida",
    url: "https://example.com/reporting-analyst-intern",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: true,
    raw_job_description: "Support weekly KPI reporting, spreadsheet cleanup, dashboard updates, and manager-ready presentation notes for operations leaders.",
    raw_requirements: "Currently enrolled business, analytics, or information systems student. Excel, reporting, research, presentation, and SQL basics preferred."
  },
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Business Intelligence Intern",
    company: "Tampa Utilities Data Office",
    location: "Hybrid - Tampa, FL",
    url: "https://example.com/bi-intern-tampa",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: false,
    raw_job_description: "Assist with SQL queries, dashboard QA, requirements notes, and reporting documentation for internal business teams.",
    raw_requirements: "Information systems, business analytics, or related major. SQL, Excel, communication, research, and attention to detail."
  },
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Entry-Level Operations Analyst",
    company: "Florida Claims Services",
    location: "Remote, US",
    url: "https://example.com/entry-ops-analyst",
    employment_type: "Full-time",
    remote_flag: true,
    easy_apply_flag: true,
    raw_job_description: "Analyze claim operations, maintain reports, document workflows, and help managers identify process bottlenecks.",
    raw_requirements: "0-1 years experience. Excel, data analysis, reporting, research, and business process interest."
  },
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Finance Data Analyst Intern",
    company: "Southeast Banking Partners",
    location: "Jacksonville, Florida",
    url: "https://example.com/finance-data-analyst-intern",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: true,
    raw_job_description: "Prepare finance operations dashboards, reconcile spreadsheet data, and summarize findings for banking operations teams.",
    raw_requirements: "Business student, Excel, SQL exposure, data analysis, reporting, and US work authorization."
  },
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Administrative Office Intern",
    company: "Tampa Medical Administration",
    location: "Tampa, FL",
    url: "https://example.com/admin-office-intern",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: true,
    raw_job_description: "Maintain office trackers, prepare spreadsheet reports, research vendors, and support daily administrative workflows.",
    raw_requirements: "Excel, Google Sheets, research, presentation, organization, and clear communication."
  },
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Senior Product Data Scientist",
    company: "National AI Marketplace",
    location: "Remote, US",
    url: "https://example.com/senior-product-data-scientist",
    employment_type: "Full-time",
    remote_flag: true,
    easy_apply_flag: false,
    raw_job_description: "Own experimentation roadmap, lead causal inference projects, and advise executives.",
    raw_requirements: "5+ years experience, Python, statistics, machine learning, experiment design, and stakeholder leadership."
  },
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Operations Intern",
    company: "Port Tampa Bay Services",
    location: "Tampa, Florida",
    url: "https://example.com/port-operations-intern",
    employment_type: "Internship",
    remote_flag: false,
    easy_apply_flag: false,
    raw_job_description: "Research operating metrics, update Excel trackers, prepare process notes, and help operations managers with weekly reporting.",
    raw_requirements: "Business, logistics, information systems, or operations student. Excel, research, reporting, presentation."
  },
  {
    source: "automation_seed",
    source_type: "simulated_search",
    job_title: "Customer Support Representative",
    company: "Sunshine Retail Support",
    location: "Tampa, FL",
    url: "https://example.com/customer-support-rep",
    employment_type: "Part-time",
    remote_flag: false,
    easy_apply_flag: true,
    raw_job_description: "Answer customer calls, resolve order issues, and update support tickets.",
    raw_requirements: "Customer service experience, phone support, weekend availability."
  }
];

let rawJobs = JSON.parse(localStorage.getItem("mce.rawJobs") || "[]");
let scoredJobs = JSON.parse(localStorage.getItem("mce.scoredJobs") || "[]");
let runLog = JSON.parse(localStorage.getItem("mce.runLog") || "[]");
let automationLog = JSON.parse(localStorage.getItem("mce.automationLog") || "[]");
let sendLog = JSON.parse(localStorage.getItem("mce.sendLog") || "[]");
let actionPackages = JSON.parse(localStorage.getItem("mce.actionPackages") || "[]");
let connectorHealth = JSON.parse(localStorage.getItem("mce.connectorHealth") || "null");
let replySyncState = JSON.parse(localStorage.getItem("mce.replySyncState") || "null");

const $ = (id) => document.getElementById(id);

function boot() {
  renderProfile();
  renderOutboundMode();
  renderConnectorStatus();
  renderReplySyncStatus();
  renderMetrics();
  renderResults();
  renderDrafts();
  renderAutomationLog();
  renderSendLog();
  renderApprovalQueue();
  renderPackageMetrics();
  $("loadSampleButton").addEventListener("click", loadSampleJobs);
  $("ingestButton").addEventListener("click", ingestPastedJobs);
  $("runButton").addEventListener("click", runEngine);
  $("automationRunButton").addEventListener("click", runAutomationCycle);
  $("agentSendButton").addEventListener("click", runAgentSendLayer);
  $("approvalQueueBody").addEventListener("click", handleApprovalAction);
  $("clearButton").addEventListener("click", clearRun);
  $("clearAutomationButton").addEventListener("click", clearAutomationLog);
  $("clearSendButton").addEventListener("click", clearSendLog);
  $("resultsBody").addEventListener("click", handleJobTableClick);
  $("closeDrawerButton").addEventListener("click", closeJobDrawer);
  $("detailOverlay").addEventListener("click", closeJobDrawer);
  $("decisionFilter").addEventListener("change", renderResults);
  $("draftSelect").addEventListener("change", renderDrafts);
  $("sendMode").addEventListener("change", renderOutboundMode);
  $("syncRepliesButton").addEventListener("click", syncReplyTracking);
  $("copySummaryButton").addEventListener("click", copySummary);
  $("downloadJsonButton").addEventListener("click", () => download("mce-run.json", JSON.stringify(buildExport(), null, 2), "application/json"));
  $("downloadCsvButton").addEventListener("click", () => download("mce-scored-jobs.csv", toCsv(scoredJobs), "text/csv"));
  refreshConnectorHealth();
}

function renderOutboundMode() {
  const mode = $("sendMode")?.value || "safe_ledger";
  const labels = {
    safe_ledger: "Safe ledger",
    mailto_ready: "Mailto draft",
    gmail_draft: "Gmail draft",
    gmail_send: "Live Gmail"
  };
  $("outboundMode").textContent = labels[mode] || "Draft only";
}

function renderConnectorStatus() {
  let status = "Connector offline";
  if (connectorHealth?.connected) {
    status = `${connectorHealth.connector_label || "Connector"} online`;
  } else if (connectorHealth?.live_send_allowed === false) {
    status = "Live Gmail locked";
  }
  $("connectorStatus").textContent = status;
}

function renderReplySyncStatus() {
  if (!replySyncState) {
    $("replySyncStatus").textContent = "Reply tracking idle";
    return;
  }
  const label = replySyncState.synced_at ? `Reply sync ${new Date(replySyncState.synced_at).toLocaleTimeString()}` : "Reply tracking idle";
  $("replySyncStatus").textContent = label;
}

function renderProfile() {
  $("candidateName").textContent = candidateProfile.full_name;
  $("roleTags").innerHTML = candidateProfile.target_roles.map((role) => `<span class="tag">${escapeHtml(role)}</span>`).join("");
  $("skillTags").innerHTML = candidateProfile.skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("");
}

function loadSampleJobs() {
  rawJobs = dedupeJobs([...rawJobs, ...sampleJobs.map(normalizeJob)]);
  persist();
  $("ingestStatus").textContent = `${rawJobs.length} jobs loaded.`;
  renderMetrics();
  renderResults();
}

function ingestPastedJobs() {
  const text = $("jobInput").value.trim();
  if (!text) {
    $("ingestStatus").textContent = "Paste jobs first.";
    return;
  }
  const parsed = parseJobs(text).map(normalizeJob);
  rawJobs = dedupeJobs([...rawJobs, ...parsed]);
  persist();
  $("ingestStatus").textContent = `${parsed.length} ingested, ${rawJobs.length} unique jobs total.`;
  $("jobInput").value = "";
  renderMetrics();
  renderResults();
}

function runEngine() {
  if (rawJobs.length === 0) loadSampleJobs();
  const startedAt = new Date().toISOString();
  const cycleId = `cycle_${Date.now()}`;
  const criteria = readAutomationCriteria();
  scoredJobs = rawJobs.map((job) => scoreJob(job, candidateProfile, criteria)).sort((a, b) => b.fit_score - a.fit_score);
  actionPackages = refreshActionPackages(scoredJobs, actionPackages, cycleId, startedAt);
  const counts = countDecisions(scoredJobs);
  const packageCounts = countActionPackages(actionPackages, cycleId);
  runLog.unshift({
    run_id: cycleId,
    run_timestamp: startedAt,
    jobs_ingested: rawJobs.length,
    jobs_scored: scoredJobs.length,
    apply_now_count: counts.APPLY_NOW,
    review_count: counts.REVIEW,
    skip_count: counts.SKIP,
    action_packages_created: packageCounts.created,
    blocked_packages: packageCounts.blocked,
    ready_for_review_packages: packageCounts.ready,
    approved_packages: packageCounts.approved,
    skipped_or_blocked_reasons: buildCycleReasonDigest(scoredJobs, actionPackages, cycleId),
    dashboard_email_status: "draft_only_local_dashboard",
    errors_count: 0,
    notes: "Scored jobs were converted into local action packages where eligible; external sending remains disabled."
  });
  persist();
  renderMetrics();
  renderResults();
  renderSummary();
  renderDrafts();
  renderApprovalQueue();
}

function runAutomationCycle() {
  const criteria = readAutomationCriteria();
  const startedAt = new Date().toISOString();
  const cycleId = `auto_${Date.now()}`;
  setAutomationStatus("Searching");
  const discovered = discoverJobs(criteria);
  const normalized = discovered.map(normalizeJob);
  rawJobs = dedupeJobs(criteria.sourceMode === "pilot_seed" ? normalized : [...rawJobs, ...normalized]).slice(0, criteria.maxJobs);

  setAutomationStatus("Scoring");
  scoredJobs = rawJobs
    .map((job) => scoreJob(job, candidateProfile, criteria))
    .sort((a, b) => b.fit_score - a.fit_score);
  actionPackages = refreshActionPackages(scoredJobs, actionPackages, cycleId, startedAt);

  setAutomationStatus("Acting");
  const actions = scoredJobs.map((job) => buildAutomationAction(job, criteria, startedAt));
  automationLog = [...actions, ...automationLog].slice(0, 80);
  const counts = countDecisions(scoredJobs);
  const packageCounts = countActionPackages(actionPackages, cycleId);
  runLog.unshift({
    run_id: cycleId,
    run_timestamp: startedAt,
    jobs_ingested: rawJobs.length,
    jobs_scored: scoredJobs.length,
    apply_now_count: counts.APPLY_NOW,
    review_count: counts.REVIEW,
    skip_count: counts.SKIP,
    action_packages_created: packageCounts.created,
    blocked_packages: packageCounts.blocked,
    ready_for_review_packages: packageCounts.ready,
    approved_packages: packageCounts.approved,
    skipped_or_blocked_reasons: buildCycleReasonDigest(scoredJobs, actionPackages, cycleId),
    dashboard_email_status: `${criteria.actionPolicy}_automation_dashboard`,
    errors_count: 0,
    notes: `Automation cycle completed with ${criteria.sourceMode}; eligible jobs were converted into local action packages.`
  });
  persist();
  renderMetrics();
  renderResults();
  renderSummary();
  renderDrafts();
  renderAutomationLog();
  renderApprovalQueue();
  setAutomationStatus("Cycle complete");
}

function refreshActionPackages(jobs, existingPackages, cycleId, timestamp) {
  const existingByJob = new Map(existingPackages.map((pkg) => [pkg.job_id, pkg]));
  const retained = existingPackages.filter((pkg) => !jobs.some((job) => job.job_id === pkg.job_id && ["APPLY_NOW", "REVIEW"].includes(job.decision)));
  const packages = jobs
    .filter((job) => ["APPLY_NOW", "REVIEW"].includes(job.decision))
    .map((job) => buildActionPackage(job, existingByJob.get(job.job_id), cycleId, timestamp));
  return [...packages, ...retained].slice(0, 120);
}

function buildActionPackage(job, previous, cycleId, timestamp) {
  const actionType = determineActionType(job);
  const readiness = validateActionMaterials(job, actionType);
  const existingApproval = ["APPROVED", "REJECTED", "BLOCKED_BY_OPERATOR"].includes(previous?.approval_status) ? previous.approval_status : "";
  const baseApproval = readiness.complete ? job.decision === "APPLY_NOW" ? "READY_FOR_REVIEW" : "NEEDS_AGENT_REVIEW" : "BLOCKED_MISSING_MATERIALS";
  const approvalStatus = existingApproval || baseApproval;
  const sendStatus = approvalStatus === "APPROVED" ? previous?.send_status || "SAFE_LEDGER_READY" : approvalStatus.startsWith("BLOCKED") || approvalStatus === "REJECTED" ? "NOT_READY" : "NOT_READY";
  return {
    action_id: previous?.action_id || `action_${hash(`${job.job_id}${actionType}`)}`,
    cycle_id: cycleId,
    job_id: job.job_id,
    company: job.company,
    role: job.job_title,
    score: job.fit_score,
    decision: job.decision,
    action_type: actionType,
    draft_status: readiness.draftStatus,
    materials_status: readiness.complete ? "COMPLETE" : "BLOCKED",
    approval_status: approvalStatus,
    send_status: sendStatus,
    created_at: previous?.created_at || timestamp,
    updated_at: timestamp,
    block_reason: readiness.complete ? previous?.block_reason || "" : readiness.reasons.join(" "),
    next_recommended_operator_action: nextOperatorAction(approvalStatus, actionType, readiness),
    material_checks: readiness.checks,
    draft_subject: job.recommended_subject_line || "",
    draft_body: job.draft_email_body || job.draft_short_note || "",
    job_url: job.url || "",
    recommended_cv: job.recommended_cv || "",
    recruiter_contact: extractRecipient(job),
    last_reviewed_at: previous?.last_reviewed_at || ""
  };
}

function determineActionType(job) {
  if (extractRecipient(job)) return "outreach email";
  if (job.url || job.easy_apply_flag) return "manual application";
  if (job.decision === "REVIEW") return "referral ask";
  return "follow-up";
}

function validateActionMaterials(job, actionType) {
  const checks = [
    { key: "company", label: "Target company exists", pass: Boolean(job.company && job.company !== "Company not listed") },
    { key: "role", label: "Target role exists", pass: Boolean(job.job_title && job.job_title !== "Untitled pasted role" && job.job_title !== "Pasted Job") },
    { key: "cv", label: "Resume/CV reference exists", pass: Boolean(job.recommended_cv) },
    { key: "application_link", label: "Application link or recruiter contact exists", pass: Boolean(job.url || extractRecipient(job)) }
  ];
  if (actionType === "outreach email" || job.decision === "APPLY_NOW") {
    checks.push({ key: "draft", label: "Outreach draft exists", pass: Boolean(job.draft_email_body && job.draft_email_body.length > 120) });
  } else {
    checks.push({ key: "draft", label: "Outreach draft optional", pass: true });
  }
  const failed = checks.filter((check) => !check.pass);
  return {
    complete: failed.length === 0,
    checks,
    reasons: failed.map((check) => check.label),
    draftStatus: checks.find((check) => check.key === "draft")?.pass ? "READY" : "MISSING"
  };
}

function nextOperatorAction(status, actionType, readiness) {
  if (status === "READY_FOR_REVIEW") return `Inspect package, confirm ${actionType}, then approve or reject.`;
  if (status === "NEEDS_AGENT_REVIEW") return "Review fit and materials, then mark ready, block, approve, or reject.";
  if (status === "APPROVED") return "Approved locally; connector remains disabled until explicit setup.";
  if (status === "REJECTED") return "No external action; keep package as an audit record.";
  if (status === "BLOCKED_BY_OPERATOR") return "Operator marked this blocked; fix materials before retrying.";
  return `Fix missing materials: ${readiness.reasons.join(", ") || "unknown issue"}.`;
}

function countActionPackages(packages, cycleId = "") {
  const scoped = cycleId ? packages.filter((pkg) => pkg.cycle_id === cycleId) : packages;
  return {
    created: scoped.length,
    blocked: scoped.filter((pkg) => pkg.materials_status === "BLOCKED" || pkg.approval_status.includes("BLOCKED")).length,
    ready: scoped.filter((pkg) => pkg.approval_status === "READY_FOR_REVIEW").length,
    approved: scoped.filter((pkg) => pkg.approval_status === "APPROVED").length,
    waitingAgent: scoped.filter((pkg) => pkg.approval_status === "NEEDS_AGENT_REVIEW").length
  };
}

function buildCycleReasonDigest(jobs, packages, cycleId) {
  const skipped = jobs
    .filter((job) => job.decision === "SKIP")
    .flatMap((job) => job.reasons_to_skip || [])
    .slice(0, 4);
  const blocked = packages
    .filter((pkg) => pkg.cycle_id === cycleId && (pkg.materials_status === "BLOCKED" || pkg.approval_status.includes("BLOCKED")))
    .map((pkg) => `${pkg.company}: ${pkg.block_reason}`)
    .slice(0, 4);
  return [...skipped, ...blocked].filter(Boolean);
}

function runAgentSendLayer() {
  if (!actionPackages.length) {
    setSendStatus("Needs scored jobs");
    $("sendReport").textContent = "No action packages found. Run the engine or automation cycle first.";
    return;
  }
  const timestamp = new Date().toISOString();
  setSendStatus("Reviewing");
  let advanced = 0;
  let blocked = 0;
  actionPackages = actionPackages.map((pkg) => {
    if (pkg.approval_status !== "NEEDS_AGENT_REVIEW") return pkg;
    if (pkg.materials_status !== "COMPLETE") {
      blocked += 1;
      return { ...pkg, approval_status: "BLOCKED_MISSING_MATERIALS", send_status: "NOT_READY", updated_at: timestamp, next_recommended_operator_action: "Fix missing materials before agent review." };
    }
    advanced += 1;
    return {
      ...pkg,
      approval_status: "READY_FOR_REVIEW",
      updated_at: timestamp,
      last_reviewed_at: timestamp,
      next_recommended_operator_action: `Agent review passed. Inspect package, confirm ${pkg.action_type}, then approve or reject.`
    };
  });
  sendLog = [{
    log_id: `send_log_${hash(`${timestamp}agent_package_review`)}`,
    timestamp,
    outcome: "AGENT_PACKAGE_REVIEW_COMPLETE",
    job_id: "multiple",
    job_title: "Action package review",
    company: "Mark Career Engine",
    score: "",
    materials: `${advanced} advanced; ${blocked} blocked`,
    action_detail: "Agent package review moved eligible REVIEW packages into the approval queue. No external messages were sent.",
    recipient: "",
    mailto_url: "",
    send_mode: readSendCriteria().sendMode,
    approval_status: "RECORDED"
  }, ...sendLog].slice(0, 80);
  persist();
  renderResults();
  renderDrafts();
  renderSendLog();
  renderApprovalQueue();
  renderPackageMetrics();
  renderSummary();
  setSendStatus(advanced ? "Approval needed" : "Review complete");
  $("sendReport").textContent = `Agent package review complete\n\nMoved to approval queue: ${advanced}\nBlocked for missing materials: ${blocked}\n\nNo live send was executed.`;
}

function readAutomationCriteria() {
  const applyThreshold = clamp(Number($("applyThreshold")?.value || 80), 50, 100);
  const reviewThreshold = Math.min(applyThreshold - 1, clamp(Number($("reviewThreshold")?.value || 65), 40, 99));
  return {
    sourceMode: $("sourceMode")?.value || "pilot_seed",
    maxJobs: clamp(Number($("maxJobs")?.value || 18), 5, 50),
    applyThreshold,
    reviewThreshold,
    searchFocus: $("searchFocus")?.value || "",
    actionPolicy: $("actionPolicy")?.value || "draft_only"
  };
}

function readSendCriteria() {
  return {
    sendRule: $("sendRule")?.value || "agent_approved_apply_now",
    sendThreshold: clamp(Number($("sendThreshold")?.value || 85), 70, 100),
    sendMode: $("sendMode")?.value || "safe_ledger"
  };
}

function shouldConsiderForSend(job, criteria) {
  if (job.fit_score < criteria.sendThreshold) return false;
  if (criteria.sendRule === "agent_approved_review_plus") return job.decision === "APPLY_NOW" || job.decision === "REVIEW";
  return job.decision === "APPLY_NOW";
}

function reviewSendMaterials(job, criteria, timestamp) {
  const checks = agentMaterialChecks(job, criteria);
  const accepted = checks.every((check) => check.pass);
  const missingRecipient = !extractRecipient(job);
  const outcome = accepted ? "AGENT_APPROVAL_PENDING" : "AGENT_BLOCKED_NEEDS_FIX";
  const actionDetail = accepted
    ? buildPendingActionDetail(job, criteria, missingRecipient)
    : checks.filter((check) => !check.pass).map((check) => check.note).join(" ");
  const draftUrl = accepted && !missingRecipient ? buildDraftUrl(job, criteria.sendMode) : "";
  return {
    log_id: `send_log_${hash(`${timestamp}${job.job_id}${outcome}`)}`,
    timestamp,
    outcome,
    job_id: job.job_id,
    job_title: job.job_title,
    company: job.company,
    score: job.fit_score,
    materials: buildMaterialsSummary(job),
    action_detail: actionDetail,
    recipient: extractRecipient(job),
    mailto_url: accepted && criteria.sendMode === "mailto_ready" && !missingRecipient ? buildMailtoUrl(job) : "",
    draft_url: draftUrl,
    draft_provider: criteria.sendMode,
    send_mode: criteria.sendMode,
    approval_status: accepted ? "PENDING" : "BLOCKED"
  };
}

function agentMaterialChecks(job, criteria) {
  const text = `${job.draft_email_body || ""} ${job.draft_short_note || ""}`.toLowerCase();
  return [
    { pass: job.fit_score >= criteria.sendThreshold, note: `Score ${job.fit_score} is below send threshold ${criteria.sendThreshold}.` },
    { pass: criteria.sendRule === "agent_approved_review_plus" ? ["APPLY_NOW", "REVIEW"].includes(job.decision) : job.decision === "APPLY_NOW", note: "Decision is not approved by the send rule." },
    { pass: Boolean(job.recommended_cv), note: "Recommended CV variant is missing." },
    { pass: Boolean(job.recommended_subject_line), note: "Subject line is missing." },
    { pass: Boolean(job.draft_email_body && job.draft_email_body.length > 120), note: "Email draft is missing or too short." },
    { pass: Boolean(job.draft_short_note && job.draft_short_note.length > 60), note: "Short note is missing or too short." },
    { pass: !/(years of experience|managed a team|expert in python|machine learning experience)/.test(text), note: "Draft may imply unsupported experience." },
    { pass: !job.missing_requirements?.some((item) => /experience requirement may exceed/i.test(item)), note: "Experience mismatch needs human review." }
  ];
}

function buildPendingActionDetail(job, criteria, missingRecipient) {
  if (criteria.sendMode === "gmail_draft" && !missingRecipient) {
    return `Agent checks passed. Approve to reveal a Gmail compose draft for ${extractRecipient(job)}.`;
  }
  if (criteria.sendMode === "mailto_ready" && !missingRecipient) {
    return `Agent checks passed. Approve to reveal a mailto link for ${extractRecipient(job)}.`;
  }
  if (missingRecipient) {
    return "Agent checks passed. A recruiter email or application endpoint is still needed before any external action.";
  }
  return "Agent checks passed. Approve to record a local send-ready action.";
}

function buildMaterialsSummary(job) {
  return `${job.recommended_cv}; subject; email draft; short note`;
}

function buildSendReport(pending, blocked, reviews) {
  if (!reviews.length) return "No jobs met the current send rule and minimum score.";
  const pendingLines = pending.map((item) => `- Pending approval: ${item.job_title} at ${item.company}. ${item.action_detail}`).join("\n") || "- No actions waiting for approval.";
  const blockedLines = blocked.map((item) => `- Blocked: ${item.job_title} at ${item.company}. ${item.action_detail}`).join("\n") || "- No blocked sends.";
  return `Agent review complete\n\nPending your approval: ${pending.length}\nBlocked: ${blocked.length}\n\n${pendingLines}\n\n${blockedLines}\n\nDraft links are revealed only after approval and still require your click to open.`;
}

function extractRecipient(job) {
  const text = `${job.recipient || ""} ${job.recruiter_email || ""} ${job.raw_job_description || ""} ${job.raw_requirements || ""}`;
  const match = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return match ? match[0] : "";
}

function buildMailtoUrl(job) {
  const recipient = extractRecipient(job);
  const subject = encodeURIComponent(job.recommended_subject_line);
  const body = encodeURIComponent(job.draft_email_body);
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

function buildGmailComposeUrl(job) {
  const recipient = extractRecipient(job);
  const subject = encodeURIComponent(job.recommended_subject_line);
  const body = encodeURIComponent(`${job.draft_email_body}\n\n${job.draft_short_note}`);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${subject}&body=${body}`;
}

function buildDraftUrl(job, sendMode) {
  if (sendMode === "gmail_draft") return buildGmailComposeUrl(job);
  if (sendMode === "mailto_ready") return buildMailtoUrl(job);
  return "";
}

async function dispatchLiveEmail(pkg, timestamp, criteria) {
  const job = scoredJobs.find((item) => item.job_id === pkg.job_id) || {};
  const response = await fetch("/api/send", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      job_id: pkg.job_id,
      action_id: pkg.action_id,
      cycle_id: pkg.cycle_id,
      company: pkg.company,
      role: pkg.role,
      recipient: pkg.recruiter_contact || extractRecipient(job),
      subject: pkg.draft_subject || job.recommended_subject_line || "",
      body: pkg.draft_body || job.draft_email_body || "",
      short_note: job.draft_short_note || "",
      score: pkg.score,
      decision: pkg.decision,
      send_mode: criteria.sendMode,
      reply_hierarchy: buildReplyHierarchy(),
      sent_at: timestamp
    })
  });
  if (!response.ok) {
    throw new Error(await response.text());
  }
  const result = await response.json();
  connectorHealth = { connected: true, connector_label: result.connector_label || "Gmail", last_checked_at: new Date().toISOString() };
  localStorage.setItem("mce.connectorHealth", JSON.stringify(connectorHealth));
  renderConnectorStatus();
  return result;
}

async function refreshConnectorHealth() {
  try {
    const response = await fetch("/api/health");
    if (!response.ok) throw new Error("Connector health unavailable");
    connectorHealth = await response.json();
    localStorage.setItem("mce.connectorHealth", JSON.stringify(connectorHealth));
  } catch {
    connectorHealth = { connected: false, connector_label: "Connector" };
  }
  renderConnectorStatus();
}

async function syncReplyTracking() {
  if (!connectorHealth?.connected) {
    $("replySyncStatus").textContent = "Connector offline";
    return;
  }
  $("replySyncStatus").textContent = "Syncing replies";
  try {
    const response = await fetch("/api/replies/sync", { method: "POST", headers: { "content-type": "application/json" } });
    if (!response.ok) throw new Error(await response.text());
    const result = await response.json();
    applyReplySyncResult(result);
    replySyncState = result;
    localStorage.setItem("mce.replySyncState", JSON.stringify(replySyncState));
    renderReplySyncStatus();
    persist();
    renderResults();
    renderApprovalQueue();
    renderSendLog();
    renderSummary();
    $("sendReport").textContent = result.summary || "Reply sync complete.";
  } catch (error) {
    replySyncState = { synced_at: new Date().toISOString(), error: error.message };
    localStorage.setItem("mce.replySyncState", JSON.stringify(replySyncState));
    renderReplySyncStatus();
    $("sendReport").textContent = `Reply sync failed: ${error.message}`;
  }
}

function applyReplySyncResult(result) {
  const replies = Array.isArray(result.replies) ? result.replies : [];
  const replyByJobId = new Map(replies.map((reply) => [reply.job_id, reply]));
  actionPackages = actionPackages.map((pkg) => {
    const reply = replyByJobId.get(pkg.job_id);
    if (!reply) return pkg;
    return {
      ...pkg,
      reply_status: reply.reply_status,
      reply_priority: reply.reply_priority,
      reply_next_operator_action: reply.next_operator_action,
      reply_summary: reply.reply_summary,
      next_recommended_operator_action: reply.next_operator_action,
      last_reply_at: reply.reply_timestamp,
      updated_at: result.synced_at || pkg.updated_at
    };
  });
  scoredJobs = scoredJobs.map((job) => {
    const reply = replyByJobId.get(job.job_id);
    if (!reply) return job;
    return {
      ...job,
      reply_status: reply.reply_status,
      reply_priority: reply.reply_priority,
      reply_next_action: reply.next_operator_action,
      reply_summary: reply.reply_summary,
      next_recommended_operator_action: reply.next_operator_action,
      last_reply_at: reply.reply_timestamp,
      final_status: reply.reply_status === "rejected" ? "skipped" : job.final_status
    };
  });
  const replyLogs = replies.map((reply) => buildReplyAuditLog(reply, result.synced_at || new Date().toISOString()));
  sendLog = [...replyLogs, ...sendLog].slice(0, 80);
}

function buildReplyAuditLog(reply, timestamp) {
  return {
    log_id: `reply_log_${hash(`${timestamp}${reply.job_id}${reply.reply_priority}`)}`,
    timestamp,
    outcome: reply.audit_outcome,
    job_id: reply.job_id,
    job_title: reply.job_title,
    company: reply.company,
    score: reply.score || "",
    materials: reply.reply_status,
    action_detail: reply.next_operator_action,
    recipient: reply.recipient || "",
    mailto_url: "",
    draft_url: "",
    draft_provider: "reply_sync",
    send_mode: "reply_sync",
    approval_status: "RECORDED",
    message_id: reply.message_id || "",
    thread_id: reply.thread_id || "",
    delivery_status: "",
    reply_status: reply.reply_status,
    reply_priority: reply.reply_priority,
    reply_next_action: reply.next_operator_action
  };
}

function buildReplyHierarchy() {
  return [
    { reply_status: "interview_scheduled", priority: 1, next_action: "Confirm the interview time and prepare." },
    { reply_status: "positive_interest", priority: 2, next_action: "Respond quickly and continue the conversation." },
    { reply_status: "needs_info", priority: 3, next_action: "Answer questions and attach the requested material." },
    { reply_status: "out_of_office", priority: 4, next_action: "Schedule a follow-up after the return date." },
    { reply_status: "no_reply", priority: 5, next_action: "Queue a polite follow-up after the waiting window." },
    { reply_status: "rejected", priority: 6, next_action: "Archive and stop outreach unless a new opening appears." }
  ];
}

function discoverJobs(criteria) {
  const focus = criteria.searchFocus.toLowerCase();
  const focusedSeed = searchSeedJobs.filter((job) => {
    const haystack = `${job.job_title} ${job.company} ${job.location} ${job.raw_job_description}`.toLowerCase();
    return focus.split(",").some((term) => term.trim() && term.trim().split(/\s+/).some((part) => haystack.includes(part)));
  });
  const seed = focusedSeed.length ? focusedSeed : searchSeedJobs;
  if (criteria.sourceMode === "local_pool") return rawJobs.slice(0, criteria.maxJobs);
  if (criteria.sourceMode === "mixed") return [...rawJobs, ...seed].slice(0, criteria.maxJobs);
  return seed.slice(0, criteria.maxJobs);
}

function buildAutomationAction(job, criteria, timestamp) {
  const action = job.decision === "APPLY_NOW"
    ? criteria.actionPolicy === "human_approval" ? "APPROVAL_QUEUE" : "AUTO_DRAFT_READY"
    : job.decision === "REVIEW" ? "REVIEW_QUEUE" : "AUTO_SKIPPED";
  const stage = job.decision === "APPLY_NOW" ? "queue_application_draft" : job.decision === "REVIEW" ? "queue_review" : "skip";
  return {
    log_id: `auto_log_${hash(`${timestamp}${job.job_id}${action}`)}`,
    timestamp,
    stage,
    outcome: action,
    job_id: job.job_id,
    job_title: job.job_title,
    company: job.company,
    reason: actionReason(job, criteria),
    action_policy: criteria.actionPolicy,
    score: job.fit_score
  };
}

function actionReason(job, criteria) {
  if (job.decision === "APPLY_NOW") {
    return `Score ${job.fit_score} met auto-draft threshold ${criteria.applyThreshold}; draft and CV recommendation created.`;
  }
  if (job.decision === "REVIEW") {
    return `Score ${job.fit_score} met review threshold ${criteria.reviewThreshold}; human judgment recommended.`;
  }
  return `Score ${job.fit_score} below review threshold ${criteria.reviewThreshold}; skipped with reasons retained.`;
}

function normalizeJob(job) {
  const normalized = {
    job_id: job.job_id || "",
    source: job.source || "manual",
    source_type: job.source_type || "pasted",
    job_title: clean(job.job_title || job.title || "Untitled pasted role"),
    company: clean(job.company || "Company not listed"),
    location: clean(job.location || "Location not listed"),
    url: clean(job.url || ""),
    posted_date: clean(job.posted_date || ""),
    employment_type: clean(job.employment_type || ""),
    remote_flag: Boolean(job.remote_flag || /remote/i.test(job.location || "")),
    easy_apply_flag: Boolean(job.easy_apply_flag || /easy apply/i.test(`${job.raw_job_description || ""} ${job.raw_requirements || ""}`)),
    raw_job_description: clean(job.raw_job_description || job.description || ""),
    raw_requirements: clean(job.raw_requirements || job.requirements || ""),
    ingest_timestamp: job.ingest_timestamp || new Date().toISOString()
  };
  normalized.dedupe_hash = hash(`${normalized.url}|${normalized.company}|${normalized.job_title}|${normalized.location}`.toLowerCase());
  normalized.job_id = normalized.job_id || `job_${normalized.dedupe_hash}`;
  return normalized;
}

function parseJobs(text) {
  const lines = text.split(/\r?\n/).filter(Boolean);
  const first = lines[0] || "";
  if (first.includes(",") && /title|job_title/i.test(first)) return parseCsv(text);
  return [{
    job_title: extractLine(text, /(?:job title|title):\s*(.+)/i) || "Pasted Job",
    company: extractLine(text, /company:\s*(.+)/i) || "Company not listed",
    location: extractLine(text, /location:\s*(.+)/i) || "Location not listed",
    url: extractLine(text, /https?:\/\/\S+/i) || "",
    raw_job_description: text,
    raw_requirements: text
  }];
}

function parseCsv(text) {
  const rows = text.split(/\r?\n/).filter(Boolean).map(splitCsvLine);
  const headers = rows.shift().map((header) => header.trim().toLowerCase());
  return rows.map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] || ""])));
}

function splitCsvLine(line) {
  const cells = [];
  let cell = "";
  let quoted = false;
  for (const char of line) {
    if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) {
      cells.push(cell.trim());
      cell = "";
    } else {
      cell += char;
    }
  }
  cells.push(cell.trim());
  return cells;
}

function dedupeJobs(jobs) {
  const seen = new Set();
  return jobs.filter((job) => {
    const key = job.dedupe_hash || hash(`${job.url}|${job.company}|${job.job_title}|${job.location}`);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function scoreJob(job, profile, criteria = { applyThreshold: 80, reviewThreshold: 65 }) {
  const text = `${job.job_title} ${job.location} ${job.employment_type} ${job.raw_job_description} ${job.raw_requirements}`.toLowerCase();
  const title = job.job_title.toLowerCase();
  const role = roleScore(title, text);
  const seniority = seniorityScore(title, text);
  const location = locationScore(job, text);
  const skills = skillsScore(text, profile.skills);
  const education = educationScore(text);
  const friction = job.easy_apply_flag ? 5 : /portfolio|assessment|case study/.test(text) ? 1 : 3;
  const fit_score = Math.max(0, Math.min(100, role.points + seniority.points + location.points + skills.points + education.points + friction));
  const decision = fit_score >= criteria.applyThreshold ? "APPLY_NOW" : fit_score >= criteria.reviewThreshold ? "REVIEW" : "SKIP";
  const recommended_cv = recommendCv(role.category, skills.matches);
  const reasons_to_apply = [
    role.reason,
    seniority.reason,
    location.reason,
    `${skills.matches.length} matching skill signals: ${skills.matches.join(", ") || "none"}`
  ].filter(Boolean);
  const reasons_to_skip = decision === "SKIP" ? buildSkipReasons(role, seniority, location, skills) : [];
  const missing_requirements = detectMissingRequirements(text, profile.skills);
  return {
    ...job,
    candidate_id: profile.candidate_id,
    fit_score,
    decision,
    confidence: fit_score >= 80 ? "high" : fit_score >= 65 ? "medium" : "low",
    role_category: role.category,
    seniority_detected: seniority.label,
    location_fit: location.label,
    skill_fit: `${skills.points}/20`,
    education_fit: `${education.points}/10`,
    experience_fit: `${seniority.points}/20`,
    visa_risk: /sponsorship not available|must be authorized/.test(text) ? "low_for_us_citizen" : "not_detected",
    reasons_to_apply,
    reasons_to_skip,
    missing_requirements,
    recommended_cv,
    recommended_outreach_type: decision === "APPLY_NOW" ? "recruiter_email_and_short_note" : decision === "REVIEW" ? "short_note" : "none",
    recommended_subject_line: buildSubject(job, role.category),
    draft_email_body: decision === "SKIP" ? "" : buildEmail(job, profile, role.category, skills.matches),
    draft_short_note: decision === "SKIP" ? "" : buildShortNote(job, profile, skills.matches),
    final_status: "drafted_not_sent",
    scored_timestamp: new Date().toISOString()
  };
}

function roleScore(title, text) {
  const direct = [
    ["business analyst", "Business Analyst"],
    ["data analyst", "Data Analyst"],
    ["reporting analyst", "Reporting Analyst"],
    ["business intelligence", "Business Intelligence"],
    ["operations", "Operations"],
    ["banking", "Banking / Financial Operations"],
    ["administrative", "Administrative / Office"]
  ];
  for (const [needle, category] of direct) {
    if (title.includes(needle)) return { points: 30, category, reason: `Direct target role match: ${category}.` };
  }
  if (/analyst|reporting|operations|finance|office|admin/.test(text)) return { points: 22, category: "Adjacent Analyst / Operations", reason: "Adjacent to target analyst or operations roles." };
  return { points: 6, category: "Unrelated", reason: "Weak role-family match." };
}

function seniorityScore(title, text) {
  const years = [...text.matchAll(/(\d+)\+?\s*(?:years|yrs)/g)].map((match) => Number(match[1]));
  const maxYears = years.length ? Math.max(...years) : 0;
  if (/intern|internship|trainee|student/.test(title + text)) return { points: 20, label: "internship", reason: "Internship or student-friendly role." };
  if (/junior|entry.level|associate/.test(title + text) || maxYears <= 2) return { points: 16, label: "entry_level", reason: "Entry-level or low-experience signal." };
  if (/senior|manager|lead|principal/.test(title) || maxYears >= 3) return { points: 2, label: "senior_or_3_plus_years", reason: "Seniority or 3+ years requirement detected." };
  return { points: 12, label: "unclear", reason: "Seniority is not explicit." };
}

function locationScore(job, text) {
  const location = job.location.toLowerCase();
  if (/tampa/.test(location)) return { points: 15, label: "tampa", reason: "Located in Tampa target market." };
  if (/fl|florida|clearwater|st\.? petersburg|orlando|miami/.test(location)) return { points: 12, label: "florida", reason: "Located in Florida target geography." };
  if (job.remote_flag || /remote.+(?:us|united states)|remote,?\s*us/.test(text)) return { points: 13, label: "remote_us", reason: "Remote US fit." };
  if (/united states|usa|us/.test(location + text)) return { points: 8, label: "us", reason: "US-based role, but not in preferred location." };
  return { points: 2, label: "weak", reason: "Location is outside target scope or unclear." };
}

function skillsScore(text, skills) {
  const aliases = {
    "Business analysis": ["business analysis", "requirements", "process documentation", "stakeholder"],
    "Data analysis": ["data analysis", "analyze", "analytics", "datasets"],
    SQL: ["sql", "query"],
    Excel: ["excel", "spreadsheet", "pivot"],
    "Google Sheets": ["google sheets", "sheets"],
    Reporting: ["reporting", "dashboard", "weekly report"],
    Research: ["research", "investigate"],
    Presentation: ["presentation", "slides", "present findings"]
  };
  const matches = skills.filter((skill) => aliases[skill].some((needle) => text.includes(needle)));
  return { points: Math.min(20, Math.round((matches.length / skills.length) * 24)), matches };
}

function educationScore(text) {
  if (/information systems|business analytics|business student|currently enrolled|student/.test(text)) return { points: 10 };
  if (/bachelor|business|analytics|finance|operations/.test(text)) return { points: 7 };
  return { points: 3 };
}

function recommendCv(category, matches) {
  if (/Data|Business Intelligence|Reporting/.test(category) || matches.includes("SQL")) return "data_analyst_cv";
  if (/Operations|Administrative|Banking/.test(category)) return "operations_admin_cv";
  return "general_analyst_cv";
}

function detectMissingRequirements(text, skills) {
  const missing = [];
  if (/tableau|power bi/.test(text)) missing.push("Tableau / Power BI not in seed profile");
  if (/python/.test(text)) missing.push("Python not in seed profile");
  if (/salesforce/.test(text)) missing.push("Salesforce not in seed profile");
  if (/portfolio/.test(text)) missing.push("Portfolio requested");
  if (/(\d+)\+?\s*(?:years|yrs)/.test(text) && !/intern|entry.level|junior/.test(text)) missing.push("Experience requirement may exceed current profile");
  if (missing.length === 0 && skills.length) missing.push("No major missing requirements detected from seed profile");
  return missing;
}

function buildSkipReasons(role, seniority, location, skills) {
  const reasons = [];
  if (role.points < 15) reasons.push("Role family is not close enough to target roles.");
  if (seniority.points < 8) reasons.push("Seniority or experience requirement is too high.");
  if (location.points < 8) reasons.push("Location fit is weak.");
  if (skills.points < 8) reasons.push("Skill overlap is thin.");
  return reasons;
}

function buildSubject(job, category) {
  return `Interest in ${job.job_title} at ${job.company}`;
}

function buildEmail(job, profile, category, matches) {
  return `Hi ${job.company} team,\n\nI am Mark Antony Maged, a Business Information Systems student at AASTMT graduating in 2028 and a US citizen targeting analyst and operations internship roles in Florida or remote US teams.\n\nThe ${job.job_title} role stood out because it connects with my interest in ${category.toLowerCase()} work and my seed skill set around ${matches.slice(0, 4).join(", ") || "analysis, reporting, and research"}.\n\nI would be glad to share my resume and learn whether my background could fit the team for this internship or entry-level opportunity.\n\nBest,\nMark Antony Maged`;
}

function buildShortNote(job, profile, matches) {
  return `Hi, I am Mark Antony Maged, a BIS student and US citizen interested in ${job.job_title} at ${job.company}. My background lines up with ${matches.slice(0, 3).join(", ") || "analysis, reporting, and research"}, and I would appreciate the chance to connect.`;
}

function renderMetrics() {
  const counts = countDecisions(scoredJobs);
  $("metricJobs").textContent = rawJobs.length || scoredJobs.length;
  $("metricApply").textContent = counts.APPLY_NOW;
  $("metricReview").textContent = counts.REVIEW;
  $("metricSkip").textContent = counts.SKIP;
  renderPackageMetrics();
}

function renderPackageMetrics() {
  $("metricPackages").textContent = actionPackages.length;
}

function renderResults() {
  const filter = $("decisionFilter").value;
  const jobs = scoredJobs.filter((job) => filter === "ALL" || job.decision === filter);
  if (!jobs.length) {
    $("resultsBody").innerHTML = `<tr><td colspan="9" class="empty">${rawJobs.length ? "Run the engine to score loaded jobs." : "No scored jobs yet."}</td></tr>`;
    return;
  }
  $("resultsBody").innerHTML = jobs.map((job) => `
    <tr class="clickable-row" data-job-id="${escapeHtml(job.job_id)}">
      <td><strong>${job.fit_score}</strong></td>
      <td><span class="decision ${job.decision}">${job.decision.replace("_", " ")}</span></td>
      <td>${escapeHtml(job.job_title)}</td>
      <td>${escapeHtml(job.company)}</td>
      <td>${escapeHtml(job.location)}</td>
      <td>${escapeHtml(job.recommended_cv)}</td>
      <td>${renderPackageState(job)}</td>
      <td>${escapeHtml(job.reasons_to_apply.join(" "))}</td>
      <td><button type="button" class="quiet inspect-job" data-job-id="${escapeHtml(job.job_id)}">Open</button></td>
    </tr>
  `).join("");
}

function renderPackageState(job) {
  const pkg = findPackageForJob(job.job_id);
  if (!pkg) return job.decision === "SKIP" ? `<span class="package-pill package-blocked">No package: skipped</span>` : `<span class="package-pill package-waiting">No package created</span>`;
  const label = pkg.approval_status.replaceAll("_", " ");
  return `<span class="package-pill ${packageStatusClass(pkg.approval_status)}">${escapeHtml(label)}</span>`;
}

function renderSummary() {
  if (!scoredJobs.length) return;
  const counts = countDecisions(scoredJobs);
  const latestRun = runLog[0] || {};
  const packageCounts = countActionPackages(actionPackages, latestRun.run_id);
  const top = scoredJobs.slice(0, 5).map((job, index) => `${index + 1}. ${job.job_title} · ${job.company} · ${job.fit_score}/100 · ${job.decision}`).join("\n");
  const latestAutomation = automationLog.slice(0, 3).map((item) => `- ${item.outcome}: ${item.job_title} at ${item.company}`).join("\n") || "- No automation actions logged yet.";
  const reasonDigest = (latestRun.skipped_or_blocked_reasons || buildCycleReasonDigest(scoredJobs, actionPackages, latestRun.run_id || "")).map((reason) => `- ${reason}`).join("\n") || "- No skip or block reasons in this cycle.";
  $("summary").textContent = `Mark Career Engine cycle digest\nCycle id: ${latestRun.run_id || "local_cycle"}\nTimestamp: ${latestRun.run_timestamp || new Date().toISOString()}\n\nJobs ingested: ${latestRun.jobs_ingested ?? rawJobs.length}\nJobs scored: ${latestRun.jobs_scored ?? scoredJobs.length}\nApply now: ${counts.APPLY_NOW}\nReview: ${counts.REVIEW}\nSkip: ${counts.SKIP}\n\nAction packages created: ${packageCounts.created}\nBlocked packages: ${packageCounts.blocked}\nReady-for-review packages: ${packageCounts.ready}\nApproved packages: ${packageCounts.approved}\n\nTop matches\n${top}\n\nAutomation outcomes\n${latestAutomation}\n\nKey skip or block reasons\n${reasonDigest}\n\nNext actions\n- Work the Action Review queue from READY FOR REVIEW first.\n- Use Open in the job table to inspect score evidence and package readiness.\n- Live Gmail sending is available only when the server connector is configured.`;
}

function renderDrafts() {
  const drafts = scoredJobs.filter((job) => job.draft_email_body);
  $("draftSelect").innerHTML = drafts.length
    ? drafts.map((job, index) => `<option value="${index}">${escapeHtml(job.company)} · ${escapeHtml(job.job_title)}</option>`).join("")
    : `<option>No drafts yet</option>`;
  if (!drafts.length) {
    $("draftPreview").textContent = "Strong matches will create recruiter email and short-note drafts here.";
    return;
  }
  const selected = drafts[Number($("draftSelect").value || 0)] || drafts[0];
  $("draftPreview").textContent = `Subject: ${selected.recommended_subject_line}\n\n${selected.draft_email_body}\n\nShort note:\n${selected.draft_short_note}`;
}

function handleJobTableClick(event) {
  const button = event.target.closest("button[data-job-id]");
  const row = event.target.closest("tr[data-job-id]");
  const jobId = button?.dataset.jobId || row?.dataset.jobId;
  if (jobId) openJobDrawer(jobId, "package");
}

function openJobDrawer(jobId, focus = "package") {
  const job = scoredJobs.find((item) => item.job_id === jobId);
  if (!job) return;
  const pkg = findPackageForJob(jobId);
  $("drawerTitle").textContent = `${job.job_title} at ${job.company}`;
  $("drawerContent").innerHTML = buildDrawerContent(job, pkg, focus);
  $("detailOverlay").hidden = false;
  $("jobDetailDrawer").hidden = false;
}

function closeJobDrawer() {
  $("detailOverlay").hidden = true;
  $("jobDetailDrawer").hidden = true;
}

function buildDrawerContent(job, pkg, focus) {
  const scoreBreakdown = [
    ["Fit score", `${job.fit_score}/100`],
    ["Role category", job.role_category],
    ["Skill fit", job.skill_fit],
    ["Education fit", job.education_fit],
    ["Experience fit", job.experience_fit],
    ["Location fit", job.location_fit]
  ];
  const packageCards = pkg ? [
    ["Action id", pkg.action_id],
    ["Action type", pkg.action_type],
    ["Draft status", pkg.draft_status],
    ["Materials", pkg.materials_status],
    ["Approval", pkg.approval_status],
    ["Send", pkg.send_status],
    ["Delivery", pkg.delivery_status || "Not sent"],
    ["Reply", pkg.reply_status || "No reply tracked"],
    ["Block reason", pkg.block_reason || "None"],
    ["Next action", pkg.next_recommended_operator_action]
  ] : [["Package", job.decision === "SKIP" ? "No package because this job was skipped." : "No action package has been created yet."]];
  const materialChecks = pkg?.material_checks?.map((check) => `- ${check.pass ? "PASS" : "BLOCK"}: ${check.label}`).join("\n") || "No package material checks available.";
  const reasons = job.decision === "SKIP" ? job.reasons_to_skip : job.reasons_to_apply;
  const draft = job.draft_email_body ? `Subject: ${job.recommended_subject_line}\n\n${job.draft_email_body}\n\nShort note:\n${job.draft_short_note}` : "No draft generated for this job.";
  return `
    <section class="detail-section">
      <h4>Score breakdown</h4>
      <div class="detail-grid">${scoreBreakdown.map(([label, value]) => detailCard(label, value)).join("")}</div>
    </section>
    <section class="detail-section">
      <h4>Package readiness</h4>
      <div class="detail-grid">${packageCards.map(([label, value]) => detailCard(label, value)).join("")}</div>
    </section>
    <section class="detail-section">
      <h4>Material gate</h4>
      <div class="drawer-draft">${escapeHtml(materialChecks)}</div>
    </section>
    <section class="detail-section">
      <h4>Why this decision</h4>
      <div class="drawer-draft">${escapeHtml((reasons || []).join("\n") || "No reasons captured.")}</div>
    </section>
    <section class="detail-section">
      <h4>Missing requirements</h4>
      <div class="drawer-draft">${escapeHtml((job.missing_requirements || []).join("\n") || "No missing requirements captured.")}</div>
    </section>
    <section class="detail-section" ${focus === "draft" ? "data-focus=\"draft\"" : ""}>
      <h4>Generated outreach draft</h4>
      <div class="drawer-draft">${escapeHtml(draft)}</div>
    </section>
    <section class="detail-section">
      <h4>Linked job information</h4>
      <div class="detail-grid">
        ${detailCard("Location", job.location)}
        ${detailCard("URL", job.url || "No URL captured")}
        ${detailCard("Employment type", job.employment_type || "Not listed")}
        ${detailCard("Source", job.source_type || job.source || "Unknown")}
      </div>
    </section>
  `;
}

function detailCard(label, value) {
  return `<div class="detail-card"><span>${escapeHtml(label)}</span><p>${escapeHtml(value ?? "")}</p></div>`;
}

function findPackageForJob(jobId) {
  return actionPackages.find((pkg) => pkg.job_id === jobId);
}

function countDecisions(jobs) {
  return jobs.reduce((counts, job) => {
    counts[job.decision] = (counts[job.decision] || 0) + 1;
    return counts;
  }, { APPLY_NOW: 0, REVIEW: 0, SKIP: 0 });
}

function renderAutomationLog() {
  if (!automationLog.length) {
    $("automationLogBody").innerHTML = `<tr><td colspan="6" class="empty">No automation cycle has run yet.</td></tr>`;
    return;
  }
  $("automationLogBody").innerHTML = automationLog.slice(0, 30).map((item) => `
    <tr>
      <td>${escapeHtml(new Date(item.timestamp).toLocaleTimeString())}</td>
      <td>${escapeHtml(item.stage)}</td>
      <td><span class="decision ${automationOutcomeClass(item.outcome)}">${escapeHtml(item.outcome.replaceAll("_", " "))}</span></td>
      <td>${escapeHtml(item.job_title)}</td>
      <td>${escapeHtml(item.company)}</td>
      <td>${escapeHtml(item.reason)}</td>
    </tr>
  `).join("");
}

function renderSendLog() {
  if (!sendLog.length) {
    $("sendLogBody").innerHTML = `<tr><td colspan="6" class="empty">No agent send action yet.</td></tr>`;
    return;
  }
  $("sendLogBody").innerHTML = sendLog.slice(0, 30).map((item) => `
    <tr>
      <td>${escapeHtml(new Date(item.timestamp).toLocaleTimeString())}</td>
      <td><span class="decision ${sendOutcomeClass(item.outcome)}">${escapeHtml(item.outcome.replaceAll("_", " "))}</span></td>
      <td>${escapeHtml(item.job_title)}</td>
      <td>${escapeHtml(item.company)}</td>
      <td>${escapeHtml(item.materials)}</td>
      <td>${escapeHtml(item.action_detail)}${(item.web_url || item.draft_url || item.mailto_url) ? `<br><a class="mailto-link" href="${escapeHtml(item.web_url || item.draft_url || item.mailto_url)}">${escapeHtml(item.web_url ? "Open Gmail thread" : item.draft_provider === "gmail_draft" ? "Open Gmail draft" : "Open email draft")}</a>` : ""}</td>
    </tr>
  `).join("");
}

function renderApprovalQueue() {
  const queue = actionPackages.filter((pkg) => ["READY_FOR_REVIEW", "NEEDS_AGENT_REVIEW", "BLOCKED_MISSING_MATERIALS"].includes(pkg.approval_status));
  const ready = queue.filter((pkg) => pkg.approval_status === "READY_FOR_REVIEW").length;
  $("approvalStatus").textContent = queue.length ? `${ready} ready / ${queue.length} queued` : "No pending actions";
  if (!queue.length) {
    $("approvalQueueBody").innerHTML = `<tr><td colspan="5" class="empty">No actions waiting for approval.</td></tr>`;
    return;
  }
  $("approvalQueueBody").innerHTML = queue.map((pkg) => `
    <tr>
      <td><strong>${escapeHtml(pkg.role)}</strong><br>${escapeHtml(pkg.company)} · ${escapeHtml(pkg.action_type)} · ${pkg.score}/100</td>
      <td><span class="package-pill ${packageStatusClass(pkg.approval_status)}">${escapeHtml(pkg.approval_status.replaceAll("_", " "))}</span><br><span class="muted-line">${escapeHtml(pkg.decision)} · ${escapeHtml(pkg.send_status.replaceAll("_", " "))}</span></td>
      <td>${escapeHtml(pkg.materials_status)}${pkg.block_reason ? `<br><span class="muted-line">${escapeHtml(pkg.block_reason)}</span>` : ""}</td>
      <td>${escapeHtml(pkg.next_recommended_operator_action)}</td>
      <td class="approval-actions">
        <button type="button" class="quiet inspect-package" data-action-id="${escapeHtml(pkg.action_id)}">Inspect</button>
        <button type="button" class="quiet view-draft" data-action-id="${escapeHtml(pkg.action_id)}">View draft</button>
        <button type="button" class="approve-action" data-action-id="${escapeHtml(pkg.action_id)}">Approve</button>
        <button type="button" class="reject-action quiet" data-action-id="${escapeHtml(pkg.action_id)}">Reject</button>
        <button type="button" class="block-action quiet" data-action-id="${escapeHtml(pkg.action_id)}">Missing materials</button>
      </td>
    </tr>
  `).join("");
}

async function handleApprovalAction(event) {
  const button = event.target.closest("button[data-action-id]");
  if (!button) return;
  const actionId = button.dataset.actionId;
  if (button.classList.contains("inspect-package") || button.classList.contains("view-draft")) {
    const pkg = actionPackages.find((item) => item.action_id === actionId);
    if (pkg) openJobDrawer(pkg.job_id, button.classList.contains("view-draft") ? "draft" : "package");
    return;
  }
  const approved = button.classList.contains("approve-action");
  const rejected = button.classList.contains("reject-action");
  const timestamp = new Date().toISOString();
  let updated;
  actionPackages = actionPackages.map((pkg) => {
    if (pkg.action_id !== actionId) return pkg;
    if (approved && pkg.materials_status !== "COMPLETE") {
      updated = { ...pkg, approval_status: "BLOCKED_MISSING_MATERIALS", send_status: "NOT_READY", updated_at: timestamp, block_reason: pkg.block_reason || "Materials are incomplete.", next_recommended_operator_action: "Fix blocked materials before approval." };
      return updated;
    }
    const approval_status = approved ? "APPROVED" : rejected ? "REJECTED" : "BLOCKED_BY_OPERATOR";
    updated = {
      ...pkg,
      approval_status,
      send_status: approved ? "SAFE_LEDGER_READY" : "NOT_READY",
      updated_at: timestamp,
      block_reason: approved ? "" : rejected ? "Operator rejected this action package." : "Operator marked package as missing materials.",
      next_recommended_operator_action: nextOperatorAction(approval_status, pkg.action_type, { reasons: [] })
    };
    return updated;
  });
  if (!updated) return;
  const sendCriteria = readSendCriteria();
  let liveResult = null;
  if (approved && updated.approval_status === "APPROVED" && sendCriteria.sendMode === "gmail_send") {
    if (!connectorHealth?.connected) {
      updated = {
        ...updated,
        send_status: "LIVE_FAILED",
        delivery_status: "BLOCKED",
        live_error: "Live Gmail connector is offline or locked.",
        updated_at: timestamp,
        next_recommended_operator_action: "Enable and verify the Gmail connector before trying a live send."
      };
      sendLog = [buildPackageAuditLog(updated, timestamp, null), ...sendLog].slice(0, 80);
      scoredJobs = scoredJobs.map((job) => job.job_id === updated.job_id ? {
        ...job,
        final_status: updated.approval_status.toLowerCase(),
        send_outcome: updated.send_status,
        send_timestamp: timestamp,
        delivery_status: updated.delivery_status || job.delivery_status || "",
        reply_status: updated.reply_status || job.reply_status || "",
        reply_priority: updated.reply_priority || job.reply_priority || "",
        reply_next_action: updated.reply_next_operator_action || job.reply_next_action || ""
      } : job);
      persist();
      renderResults();
      renderDrafts();
      renderSendLog();
      renderApprovalQueue();
      renderPackageMetrics();
      renderSummary();
      setSendStatus("Live send locked");
      $("sendReport").textContent = `${updated.role} at ${updated.company}: ${updated.next_recommended_operator_action}\n\nNo live email was sent.`;
      return;
    }
    setSendStatus("Sending live");
    try {
      liveResult = await dispatchLiveEmail(updated, timestamp, sendCriteria);
      updated = {
        ...updated,
        send_status: "LIVE_SENT",
        delivery_status: "SENT",
        provider_message_id: liveResult.messageId,
        provider_thread_id: liveResult.threadId,
        provider_name: liveResult.provider,
        provider_web_url: liveResult.webUrl || "",
        sent_at: liveResult.sentAt,
        updated_at: liveResult.sentAt,
        next_recommended_operator_action: "Live Gmail send completed. Use Sync replies to track recruiter feedback."
      };
      setSendStatus("Live Gmail sent");
    } catch (error) {
      updated = {
        ...updated,
        send_status: "LIVE_FAILED",
        delivery_status: "FAILED",
        live_error: error.message,
        updated_at: timestamp,
        next_recommended_operator_action: "Live Gmail send failed. Fix the connector and retry."
      };
      setSendStatus("Live send failed");
    }
  }
  const auditTimestamp = liveResult?.sentAt || timestamp;
  sendLog = [buildPackageAuditLog(updated, auditTimestamp, liveResult), ...sendLog].slice(0, 80);
  scoredJobs = scoredJobs.map((job) => job.job_id === updated.job_id ? {
    ...job,
    final_status: updated.approval_status.toLowerCase(),
    send_outcome: updated.send_status,
    send_timestamp: auditTimestamp,
    delivery_status: updated.delivery_status || job.delivery_status || "",
    provider_message_id: updated.provider_message_id || job.provider_message_id || "",
    provider_thread_id: updated.provider_thread_id || job.provider_thread_id || "",
    provider_web_url: updated.provider_web_url || job.provider_web_url || "",
    reply_status: updated.reply_status || job.reply_status || "",
    reply_priority: updated.reply_priority || job.reply_priority || "",
    reply_next_action: updated.reply_next_operator_action || job.reply_next_action || ""
  } : job);
  persist();
  renderResults();
  renderDrafts();
  renderSendLog();
  renderApprovalQueue();
  renderPackageMetrics();
  renderSummary();
  if (!liveResult || sendCriteria.sendMode !== "gmail_send") {
    setSendStatus(approved ? "Human approved" : rejected ? "Human rejected" : "Blocked");
  }
  $("sendReport").textContent = `${updated.role} at ${updated.company}: ${updated.next_recommended_operator_action}\n\n${updated.delivery_status === "SENT" ? "A live Gmail message was sent and can now be tracked for replies." : "No live email was sent."}`;
}

function buildPackageAuditLog(pkg, timestamp, liveResult = null) {
  const sendCriteria = readSendCriteria();
  const job = scoredJobs.find((item) => item.job_id === pkg.job_id);
  const approvedOutcome = sendCriteria.sendMode === "gmail_send"
    ? liveResult ? "HUMAN_APPROVED_GMAIL_SENT" : "HUMAN_APPROVED_GMAIL_FAILED"
    : sendCriteria.sendMode === "gmail_draft"
      ? "HUMAN_APPROVED_GMAIL_READY"
      : sendCriteria.sendMode === "mailto_ready"
        ? "HUMAN_APPROVED_MAILTO_READY"
        : "HUMAN_APPROVED_SEND_READY";
  return {
    log_id: `send_log_${hash(`${timestamp}${pkg.action_id}${pkg.approval_status}`)}`,
    timestamp,
    outcome: pkg.approval_status === "APPROVED" ? approvedOutcome : pkg.approval_status === "REJECTED" ? "HUMAN_REJECTED" : "HUMAN_BLOCKED_MISSING_MATERIALS",
    job_id: pkg.job_id,
    job_title: pkg.role,
    company: pkg.company,
    score: pkg.score,
    materials: pkg.materials_status,
    action_detail: pkg.next_recommended_operator_action,
    recipient: pkg.recruiter_contact,
    mailto_url: sendCriteria.sendMode === "mailto_ready" && pkg.approval_status === "APPROVED" && job ? buildMailtoUrl(job) : "",
    draft_url: sendCriteria.sendMode === "gmail_draft" && pkg.approval_status === "APPROVED" && job ? buildDraftUrl(job, sendCriteria.sendMode) : "",
    draft_provider: sendCriteria.sendMode,
    send_mode: sendCriteria.sendMode,
    approval_status: pkg.approval_status,
    message_id: liveResult?.messageId || "",
    thread_id: liveResult?.threadId || "",
    web_url: liveResult?.webUrl || "",
    delivery_status: pkg.delivery_status || "",
    reply_status: pkg.reply_status || "",
    reply_priority: pkg.reply_priority || "",
    reply_next_action: pkg.reply_next_operator_action || ""
  };
}

function packageStatusClass(status) {
  if (status === "READY_FOR_REVIEW" || status === "NEEDS_AGENT_REVIEW") return "package-ready";
  if (status === "APPROVED") return "package-approved";
  if (status.includes("BLOCKED") || status === "REJECTED") return "package-blocked";
  return "package-waiting";
}

function sendOutcomeClass(outcome) {
  if (outcome.includes("APPROVED")) return "APPLY_NOW";
  if (outcome.startsWith("REPLY_SYNC_")) return "REVIEW";
  if (outcome.includes("FAILED") || outcome.includes("PENDING") || outcome.includes("BLOCKED")) return "REVIEW";
  return "SKIP";
}

function setSendStatus(status) {
  $("sendStatus").textContent = status;
}

function automationOutcomeClass(outcome) {
  if (outcome === "AUTO_DRAFT_READY" || outcome === "APPROVAL_QUEUE") return "APPLY_NOW";
  if (outcome === "REVIEW_QUEUE") return "REVIEW";
  return "SKIP";
}

function setAutomationStatus(status) {
  $("automationStatus").textContent = status;
}

function clearRun() {
  rawJobs = [];
  scoredJobs = [];
  runLog = [];
  automationLog = [];
  sendLog = [];
  actionPackages = [];
  localStorage.removeItem("mce.rawJobs");
  localStorage.removeItem("mce.scoredJobs");
  localStorage.removeItem("mce.runLog");
  localStorage.removeItem("mce.automationLog");
  localStorage.removeItem("mce.sendLog");
  localStorage.removeItem("mce.actionPackages");
  $("summary").textContent = "Run the engine to generate the dashboard digest.";
  $("ingestStatus").textContent = "Cleared.";
  setAutomationStatus("Idle");
  setSendStatus("Waiting");
  renderMetrics();
  renderResults();
  renderDrafts();
  renderAutomationLog();
  renderSendLog();
  renderApprovalQueue();
  renderPackageMetrics();
  closeJobDrawer();
}

function clearAutomationLog() {
  automationLog = [];
  localStorage.removeItem("mce.automationLog");
  setAutomationStatus("Idle");
  renderAutomationLog();
}

function clearSendLog() {
  sendLog = [];
  localStorage.removeItem("mce.sendLog");
  setSendStatus("Waiting");
  $("sendReport").textContent = "Send log cleared. Run the agent review when you are ready.";
  renderSendLog();
  renderApprovalQueue();
}

function persist() {
  localStorage.setItem("mce.rawJobs", JSON.stringify(rawJobs));
  localStorage.setItem("mce.scoredJobs", JSON.stringify(scoredJobs));
  localStorage.setItem("mce.runLog", JSON.stringify(runLog));
  localStorage.setItem("mce.automationLog", JSON.stringify(automationLog));
  localStorage.setItem("mce.sendLog", JSON.stringify(sendLog));
  localStorage.setItem("mce.actionPackages", JSON.stringify(actionPackages));
}

function buildExport() {
  return {
    candidate_profile: candidateProfile,
    jobs_raw: rawJobs,
    jobs_scored: scoredJobs,
    activity_log: scoredJobs.map((job) => ({
      log_id: `log_${job.job_id}`,
      timestamp: job.scored_timestamp,
      run_id: runLog[0]?.run_id || "local_run",
      job_id: job.job_id,
      action_type: "score_and_draft",
      action_status: job.final_status,
      notes: job.decision,
      recipient: "",
      follow_up_due_date: "",
      actor: "mce_local_engine"
    })),
    automation_log: automationLog,
    action_packages: actionPackages,
    send_log: sendLog,
    automation_criteria: readAutomationCriteria(),
    send_criteria: readSendCriteria(),
    run_log: runLog,
    connector_health: connectorHealth || {},
    reply_sync_state: replySyncState || {},
    reply_hierarchy: buildReplyHierarchy(),
    security_controls: {
      outbound_mode: "human_approval_required",
      approval_policy: "Agent checks may queue a package, but a human must explicitly approve each package before it becomes send-ready.",
      secrets_policy: "No credentials stored in this app. Use environment variables for external integrations.",
      pii_policy: "Candidate contact data is shown in profile and draft context only; raw logs avoid repeating phone or email.",
      reply_tracking_policy: "Replies are ranked by hierarchy: interview, positive interest, needs info, out of office, no reply, rejection."
    }
  };
}

function toCsv(jobs) {
  const headers = ["job_id", "company", "job_title", "location", "fit_score", "decision", "confidence", "role_category", "recommended_cv", "recommended_subject_line"];
  const rows = jobs.map((job) => headers.map((key) => csvCell(job[key])).join(","));
  return `${headers.join(",")}\n${rows.join("\n")}`;
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

async function copySummary() {
  await navigator.clipboard.writeText($("summary").textContent);
  $("copySummaryButton").textContent = "Copied";
  setTimeout(() => { $("copySummaryButton").textContent = "Copy"; }, 1200);
}

function extractLine(text, pattern) {
  const match = text.match(pattern);
  return match ? (match[1] || match[0]).trim() : "";
}

function clean(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function hash(value) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = Math.imul(31, h) + value.charCodeAt(i) | 0;
  return Math.abs(h).toString(36);
}

function clamp(value, min, max) {
  if (Number.isNaN(value)) return min;
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

boot();
