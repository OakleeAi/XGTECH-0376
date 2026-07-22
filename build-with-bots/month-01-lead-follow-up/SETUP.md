# LEAD FOLLOW-UP BOT — SETUP GUIDE

Version: 1.0
Build With Bots — Month 1
Last updated: 2026-07-22

Setup time: 60-90 minutes
Technical level: No coding required

---

## BEFORE YOU START

You need accounts at:
- n8n (n8n.io — free cloud account or self-hosted)
- Anthropic (console.anthropic.com — for Claude API key)
- Supabase (supabase.com — for lead database)
- Email provider: Resend (resend.com) OR any SMTP (Gmail, etc.)
- Telegram (for operator notifications — you need a bot and your chat ID)

See REQUIRED-TOOLS.md for setup links and cost estimates for each.

---

## STEP 1 — CREATE THE SUPABASE TABLE

In your Supabase project, open the SQL editor and run:

```sql
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  inquiry TEXT,
  source TEXT,
  business_name TEXT,
  owner_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  sequence_active BOOLEAN DEFAULT true,
  replied BOOLEAN DEFAULT false,
  last_followup_day INTEGER
);

CREATE UNIQUE INDEX leads_email_idx ON leads(email);
```

---

## STEP 2 — GET YOUR ANTHROPIC API KEY

1. Go to console.anthropic.com
2. Sign in or create an account
3. Click API Keys in the left sidebar
4. Click Create Key
5. Copy the key — you will not see it again
6. Save it somewhere secure (not in Slack, not in a note, use a password manager)

---

## STEP 3 — SET UP RESEND (RECOMMENDED FOR EMAIL)

1. Go to resend.com
2. Create a free account
3. Add your sending domain (or use the Resend test domain for testing)
4. Go to API Keys > Create API Key
5. Copy the key

In n8n:
- Add a new credential > Resend API or SMTP
- For SMTP with Resend: host = smtp.resend.com, port = 587, username = resend, password = your Resend API key

---

## STEP 4 — SET UP TELEGRAM NOTIFICATIONS

You need a Telegram bot and your chat ID.

Create a bot:
1. Message @BotFather on Telegram
2. Send /newbot
3. Follow the prompts — give it a name and username
4. BotFather sends you a token. Save it.

Get your chat ID:
1. Message your new bot anything
2. Open in browser: https://api.telegram.org/bot[YOUR_BOT_TOKEN]/getUpdates
3. Find "chat":{"id": in the response — that number is your chat ID

In n8n:
- Add new credential > Telegram API
- Paste your bot token

---

## STEP 5 — IMPORT THE WORKFLOW

1. Open n8n
2. Click the + button to create a new workflow
3. Click the three-dot menu (top right) > Import from file
4. Select lead-follow-up-bot.json from this folder
5. The workflow opens

---

## STEP 6 — CONNECT CREDENTIALS

For each node with a red warning icon:

1. Click the node
2. Click the credential dropdown
3. Select "Create new" or pick an existing credential
4. Fill in the details
5. Click Save

Nodes that need credentials:
- Check for Duplicate Lead → Supabase (Postgres connection string)
- Log New Lead to Supabase → same Supabase credential
- Generate Personalized First Message → Anthropic API
- Send First Email → SMTP or Resend credential
- Telegram Alert — New Lead → Telegram API
- Get Leads Due for Follow-Up → same Supabase credential
- Generate Follow-Up Message → same Anthropic credential
- Send Follow-Up Email → same email credential
- Update Follow-Up Status in Supabase → same Supabase credential
- Stop Sequence on Reply → same Supabase credential
- Telegram Alert — Lead Replied → same Telegram credential

Supabase connection string format:
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-us-east-1.pooler.supabase.com:5432/postgres

Find this in Supabase: Settings > Database > Connection string > URI

---

## STEP 7 — UPDATE THE CONFIGURATION NODES

In the "Lead Intake Webhook" node:
- Note the webhook URL (you will put this in your form)

In the "Telegram Alert" nodes:
- Replace REPLACE_WITH_YOUR_TELEGRAM_CHAT_ID with your actual chat ID

In the "Send First Email" and "Send Follow-Up Email" nodes:
- Replace REPLACE_WITH_YOUR_FROM_EMAIL with your sending email address

---

## STEP 8 — TEST IN TEST MODE

Do not activate the workflow yet.

1. Click "Test workflow" (the play button with a lightning bolt)
2. n8n shows the test webhook URL
3. Send a test POST request using this sample payload:

```json
{
  "body": {
    "name": "Test Lead",
    "email": "your-own-email@example.com",
    "inquiry": "I am interested in your roofing services for a 2,000 sq ft home",
    "source": "Google Ads",
    "business_name": "Your Business Name",
    "owner_name": "Vince"
  }
}
```

You can send this using:
- Postman (free)
- curl: curl -X POST [TEST_WEBHOOK_URL] -H "Content-Type: application/json" -d '[PASTE JSON ABOVE]'
- n8n has a built-in "Send test event" option on Webhook nodes in some versions

4. Watch each node turn green
5. Confirm you received the email at your test address
6. Confirm you received the Telegram notification
7. Check Supabase leads table — the test lead should appear

---

## STEP 9 — CONNECT YOUR FORM

After successful test:

1. Click Activate on the workflow
2. The webhook node will show a Production URL
3. Copy that URL
4. Go to your form provider (Typeform, Tally, JotForm, Gravity Forms, etc.)
5. Set the webhook/integration URL to your n8n Production URL
6. Map the form fields to match the JSON structure:
   - name field → body.name
   - email field → body.email
   - message/inquiry field → body.inquiry
   - source (hidden field) → body.source

---

## STEP 10 — VERIFY WITH A LIVE TEST

Submit a real test through your actual form.

Confirm:
- Lead appears in Supabase leads table
- Email arrives at the lead's inbox (not spam)
- Telegram notification fires

If any step fails, see TROUBLESHOOTING.md.

---

## SAMPLE WEBHOOK PAYLOAD

Your form needs to send this structure to the webhook:

```json
{
  "body": {
    "name": "Customer First Last",
    "email": "customer@email.com",
    "inquiry": "What they are asking about",
    "source": "Where they came from (Google, Facebook, referral, etc.)",
    "business_name": "Your Business Name",
    "owner_name": "Your First Name"
  }
}
```

Most form tools let you customize the webhook payload. If yours does not, use an n8n Set node at the top of the workflow to remap the incoming fields.

---

## NOTES ON REPLY DETECTION

The "Stop Sequence on Reply" node needs to be triggered when a lead replies.

Options:

Option A — Manual (simplest):
When you see a lead replied in your inbox, go to Supabase and set replied = true and sequence_active = false for that email.

Option B — Email webhook:
If your email provider (Resend, SendGrid, Postmark) supports inbound email webhooks, set up a webhook that triggers the Stop Sequence workflow when a reply arrives.

Option C — CRM integration:
If you have a CRM that tracks replies, use its webhook to trigger the stop.

For Month 1, Option A is fine. Automate this in a future build if you have volume.
