# REQUIRED TOOLS — LEAD FOLLOW-UP BOT

Build With Bots — Month 1

---

## REQUIRED (ALL)

### n8n
Purpose: Workflow automation engine — this is where the bot lives
Account: n8n.io
Cost: Free cloud (limited executions) OR $20/month cloud OR self-hosted (free, requires server)
Setup: Sign up at n8n.io or install via Docker if self-hosting
Notes: If you already have n8n on a server, use that. Self-hosted has no execution limits.

### Anthropic (Claude API)
Purpose: Generates personalized email content
Account: console.anthropic.com
Cost: Pay as you go. This workflow uses approximately $0.01-0.05 per lead depending on message length.
At 100 leads/month: approximately $1-5/month
Setup: Create account > API Keys > Create Key
Notes: You need a credit card on file. Start with a $10 credit to test.

### Supabase
Purpose: Stores lead data, tracks follow-up status, prevents duplicates
Account: supabase.com
Cost: Free tier covers this workflow for up to ~50,000 rows
Setup: Create new project > SQL editor > run the CREATE TABLE query from SETUP.md
Notes: Use the connection pooler URL (not the direct connection) for n8n

### Email Provider (pick one)

Option A — Resend (recommended)
Purpose: Sends personalized emails
Account: resend.com
Cost: Free tier covers 3,000 emails/month (100/day)
Setup: Add domain > verify DNS > create API key
Notes: Best deliverability for transactional email. Easiest to connect to n8n.

Option B — Gmail SMTP
Purpose: Same as Resend
Account: Your existing Gmail
Cost: Free (limited to ~500 emails/day)
Setup: Enable 2FA > App Passwords > create SMTP password
Notes: Fine for low volume. Not recommended above 200 leads/month.

Option C — Any SMTP provider
Purpose: Same as above
Examples: Postmark, SendGrid, Mailgun
Cost: Varies — all have free tiers

### Telegram
Purpose: Operator notifications when new lead arrives and when lead replies
Account: Telegram app (free)
Cost: Free
Setup: Create bot via @BotFather, get your chat ID via getUpdates API call
Notes: See SETUP.md Step 4 for exact instructions

---

## OPTIONAL (ADD THESE TO UNLOCK MORE FEATURES)

### Typeform, Tally, or JotForm
Purpose: Lead intake form that sends data to the n8n webhook
Cost: Typeform free tier, Tally free, JotForm free tier available
Notes: Any form tool that supports webhooks works. Tally is free and simple.

### Twilio (for SMS instead of email)
Purpose: Send follow-ups via SMS instead of or in addition to email
Cost: ~$0.0079 per SMS sent + phone number ~$1/month
Setup: Separate tutorial — see Month 2 (Missed Call Text-Back) for full Twilio setup
Notes: Not required for Month 1. Add in a later iteration if your leads prefer SMS.

---

## ESTIMATED MONTHLY COST

| Tool | Cost |
|---|---|
| n8n (self-hosted) | $0 (server costs if on existing droplet) |
| n8n (cloud) | $0-20/month |
| Anthropic API | $1-10/month (depends on lead volume) |
| Supabase | $0 (free tier) |
| Resend | $0 (free tier up to 3,000/month) |
| Telegram | $0 |
| TOTAL | $1-30/month |

At 100 leads/month on existing infrastructure: approximately $3-8/month.
