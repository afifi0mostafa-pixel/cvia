# Render Environment Checklist

Use these settings for the first live launch on Render.

## Required

| Key | Value | Purpose |
| --- | --- | --- |
| `HOST` | `0.0.0.0` | Bind Render web traffic correctly. |
| `MCE_SEND_CONNECTOR` | `gmail_api` | Enable Gmail API send and sync. |
| `MCE_ALLOW_LIVE_SEND` | `true` | Explicit safety switch for live sends. |
| `MCE_FEEDBACK_SOURCE` | `gmail_labels` | Use Gmail label sync for reply tracking. |
| `MCE_GMAIL_SENDER_EMAIL` | your Gmail address | Sender identity for API send. |

## Gmail OAuth

Choose one of the following:

### Option A: direct access token

| Key | Value | Purpose |
| --- | --- | --- |
| `MCE_GMAIL_ACCESS_TOKEN` | OAuth access token | Fastest path for a short test launch. |

### Option B: refresh-token flow

| Key | Value | Purpose |
| --- | --- | --- |
| `MCE_GMAIL_REFRESH_TOKEN` | OAuth refresh token | Preferred for longer-lived deployment. |
| `MCE_GMAIL_CLIENT_ID` | Google OAuth client id | Needed to refresh access tokens. |
| `MCE_GMAIL_CLIENT_SECRET` | Google OAuth client secret | Needed to refresh access tokens. |

## Optional but recommended

| Key | Value | Purpose |
| --- | --- | --- |
| `PORT` | managed by Render | Leave unset unless Render asks otherwise. |

## Launch order

1. Deploy with `MCE_SEND_CONNECTOR=disabled` first if you want a dry boot.
2. Confirm `/api/health` returns healthy.
3. Set the Gmail secrets.
4. Flip `MCE_SEND_CONNECTOR=gmail_api`.
5. Flip `MCE_ALLOW_LIVE_SEND=true`.
6. Test one approved message only.
7. Run `Sync replies` after the first send.
