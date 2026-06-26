# Mark Career Engine

Local pilot for the Multi-Nodal Orchestration Job Seeking Machine brief.

## What it does

- Stores Mark's candidate profile as the Brain Layer.
- Ingests pasted CSV jobs, pasted descriptions, or sample jobs.
- Normalizes and deduplicates job records.
- Scores jobs with explainable 100-point logic.
- Routes each job to APPLY_NOW, REVIEW, or SKIP.
- Generates recruiter email and short-note drafts only.
- Can open prefilled mail links or Gmail compose drafts after approval.
- Can send live email through Gmail API when the backend connector is configured.
- Runs an automation cycle that searches a controlled source set, evaluates jobs, decides outcomes, and queues actions.
- Converts APPLY_NOW and REVIEW jobs into first-class action packages with material checks and operator next actions.
- Runs an agent material review followed by an explicit per-job human approval gate.
- Produces JSON and CSV exports for the raw jobs, scored jobs, activity log, run log, and security controls.

## Run

Open `index.html` directly, or run:

```bash
node server.mjs
```

Then open `http://localhost:4173`.

## CSV Columns

Use any of these headers:

```csv
job_title,company,location,url,employment_type,remote_flag,easy_apply_flag,raw_job_description,raw_requirements
```

## Safety Mode

By default, the pilot stays in draft-only or human-approval queue behavior. It does not send emails, submit applications, store credentials, or contact recruiters automatically unless the Gmail connector is configured on the server.

## Automation Layer

The automation cycle follows this flow:

```text
Search -> Normalize -> Dedupe -> Score -> Decide -> Queue action -> Log outcome
```

Current action outcomes:

- `AUTO_DRAFT_READY`: strong match; draft and recommended CV are ready.
- `APPROVAL_QUEUE`: strong match; held for human approval.
- `REVIEW_QUEUE`: plausible match; needs judgment before action.
- `AUTO_SKIPPED`: weak fit; skipped with reasons preserved.

## Smart Send Layer

The `Agent review queue` button performs a second material review, then puts passing packages into a human approval queue:

- Confirms the job meets the send score threshold.
- Confirms the decision is allowed by the send rule.
- Confirms the subject, email draft, short note, and recommended CV exist.
- Blocks drafts that imply unsupported experience.
- Does not create a send-ready action until Mark explicitly approves the individual package.
- Reveals a mailto or Gmail compose draft only after approval; opening it remains a separate user click.

Current send outcomes:

- `AGENT_APPROVAL_PENDING`: materials passed agent checks and are waiting for Mark's decision.
- `AGENT_BLOCKED_NEEDS_FIX`: agent found missing or unsafe materials.
- `HUMAN_APPROVED_SEND_READY`: Mark approved a local send-ready ledger action.
- `HUMAN_APPROVED_MAILTO_READY`: Mark approved a package with a mailto draft available.
- `HUMAN_APPROVED_GMAIL_READY`: Mark approved a package with a Gmail compose draft available.
- `HUMAN_REJECTED`: Mark rejected the package; no external action was created.

## Feedback loop

The app now supports reply feedback capture through Gmail sync when the Node server is configured, with webhook or manual imports still available as future extensions.

## Live connector

Set these environment variables on the Node server to enable live Gmail sending and reply sync:

- `MCE_SEND_CONNECTOR=gmail_api`
- `MCE_GMAIL_SENDER_EMAIL=you@example.com`
- `MCE_GMAIL_ACCESS_TOKEN=...` or `MCE_GMAIL_REFRESH_TOKEN` plus `MCE_GMAIL_CLIENT_ID` and `MCE_GMAIL_CLIENT_SECRET`

When enabled, approved sends can go out through Gmail, and `Sync replies` pulls thread feedback back into the queue.

## Deployment

Best-fit host for this build: Oracle Cloud Always Free.

Why Oracle:

- It can run a persistent Node server at no monthly platform cost.
- It supports an Always Free compute shape that fits a small app like this.
- It gives you control over the VM, firewall, and long-lived state.

Deploy steps:

1. Provision an Oracle Cloud Always Free compute instance.
2. Install Docker on the VM.
3. Clone this repo onto the VM.
4. Build and run the container from `Dockerfile`.
5. Set the Gmail environment variables on the VM.
6. Open the service URL and verify `/api/health`.

Use `oracle-free-deploy.md` and `ORACLE_ENV_CHECKLIST.md` for the exact variable list and launch order.

## Action Package Model

Every APPLY_NOW or REVIEW job can become an `action_package` with a concrete operator state:

- `NEEDS_AGENT_REVIEW`: REVIEW package exists but needs a second look before approval.
- `READY_FOR_REVIEW`: materials passed the gate and the action is in Mark's approval queue.
- `BLOCKED_MISSING_MATERIALS`: package is missing a required company, role, CV reference, draft, application link, or recruiter contact.
- `APPROVED`: Mark approved the local package; external sending is still disabled by default.
- `REJECTED` or `BLOCKED_BY_OPERATOR`: Mark stopped the package manually.

The material gate checks company, role, CV reference, needed outreach draft, and either an application URL or recruiter contact. The app remains local-first and mock-safe.
