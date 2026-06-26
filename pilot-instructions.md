# Pilot Instructions

## First controlled run

1. Open the app.
2. Click `Load sample jobs`.
3. Click `Run engine`.
4. Review the dashboard summary, scored table, and outreach draft preview.
5. Download JSON for the full local dataset or CSV for the scored job table.

## Automated run

1. Set `Source set` to `Pilot seed search` or `Mixed`.
2. Tune `Auto-draft score` and `Review score`.
3. Keep `Action policy` on `Draft only` unless you want a human approval queue.
4. Click `Run automation cycle`.
5. Review the cycle digest, action package counts, and `Action Review` queue.
6. Open job details from the scored table to inspect score evidence, material checks, and package readiness.

## Agent review and approval run

1. Run the engine or automation cycle first.
2. Set `Minimum send score`.
3. Leave `Action mode` on `Safe send ledger` for local testing.
4. Click `Agent review queue`.
5. Review each queued action and choose `Approve` or `Reject`.
6. Use `Missing materials` when the package should be blocked for operator cleanup.
7. For an approved mailto-ready or Gmail-ready package, use the revealed link only when you want to open a draft in your email client.

## Real jobs

Paste a CSV using these headers:

```csv
job_title,company,location,url,employment_type,remote_flag,easy_apply_flag,raw_job_description,raw_requirements
```

Then click `Ingest pasted jobs` and `Run engine`.

## Verification checklist

- APPLY_NOW jobs should be internships, junior roles, or strong entry-level fits.
- SKIP jobs should explain seniority, weak location, or weak role fit.
- Drafts must not claim experience outside the profile.
- No email or application is sent by the pilot unless the Gmail connector is explicitly enabled on the server.
- The automation cycle can decide and queue actions, but it cannot transmit applications or messages.
- The agent layer can queue safe packages, but each package requires an explicit human approval before it is recorded as send-ready.
- The app never transmits an application or email; even a mailto or Gmail draft requires a separate click.
- Reply feedback can be captured later through Gmail labels, a webhook, or a manual feedback step.
- Live Gmail sends require `MCE_SEND_CONNECTOR=gmail_api` and Gmail OAuth credentials on the Node server.
- Replace seed skills once Mark's real CV is parsed.

## Scale path

- Move localStorage exports into Google Sheets or Airtable.
- Import `n8n-workflow-design.json` manually as the node blueprint.
- Swap deterministic scoring for an LLM scoring node only after schema validation is in place.
- Keep `MCE_OUTBOUND_MODE=draft_only` until approval controls are tested.
