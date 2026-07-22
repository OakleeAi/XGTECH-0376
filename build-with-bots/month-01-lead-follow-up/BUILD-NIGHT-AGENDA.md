# BUILD NIGHT AGENDA — MONTH 1: LEAD FOLLOW-UP BOT

Build With Bots — Month 1
Format: Live Zoom screen share
Target length: 60-75 minutes

---

## PRE-CALL SETUP (15 minutes before)

- n8n open with blank workflow (do not have the finished workflow open — build it live)
- Supabase open with leads table created
- Anthropic console open, API key ready
- Resend or SMTP credentials ready
- Telegram bot created and chat ID known
- Test form ready (Tally or Postman for webhook test)
- Screen share tested — n8n visible and readable at 1080p

---

## INTRO (0:00 - 2:00)

Welcome everyone. Quick check — who has already tried importing the workflow? Who has not opened it yet?

No judgment either way. Tonight we build it from scratch so everyone understands what is happening inside each node.

If you have already set it up, watch for the details you might have missed.

---

## WHAT WE ARE BUILDING (2:00 - 5:00)

Walk through the architecture verbally before touching n8n.

"A lead submits a form. Webhook fires. We check if we have already seen this email. If it is new, we log it, send it to Claude, get back a personalized message, and send it via email. Meanwhile Telegram sends me a notification. Then separately, a cron job runs every day at 10am to check which leads are due for a follow-up."

Draw it on screen or explain node by node. No slides. Just talk through it.

---

## LIVE BUILD (5:00 - 50:00)

Build each section in order:

SECTION 1 — Webhook trigger (5:00 - 10:00)
- New workflow
- Add Webhook node
- Set path to lead-intake
- Show the test URL
- Explain the difference between test URL and production URL

SECTION 2 — Webhook response (10:00 - 12:00)
- Add Respond to Webhook node
- Wire it to the Webhook node
- Explain why you respond immediately (do not leave the form hanging)

SECTION 3 — Supabase dedupe check (12:00 - 20:00)
- Add Postgres node
- Connect Supabase credentials
- Write the SELECT query
- Add the IF node to branch: new lead vs. duplicate
- Test with a fake email

SECTION 4 — Log new lead (20:00 - 25:00)
- Add another Postgres node (INSERT)
- Wire to the true branch of the IF node
- Test — show the record appearing in Supabase

SECTION 5 — Claude first message (25:00 - 35:00)
- Add Anthropic node (or HTTP Request node if Anthropic node not available)
- Connect API key
- Write the prompt live (do not paste — write it so people see how it works)
- Show the output — is it personalized? Does it sound human?
- Adjust prompt if it sounds bad

SECTION 6 — Send email (35:00 - 42:00)
- Add Email Send node (Resend or SMTP)
- Connect credentials
- Map from address, to address, subject, body
- Send a test email live — show it arriving

SECTION 7 — Telegram notification (42:00 - 47:00)
- Add Telegram node
- Connect bot credentials
- Write the notification message
- Test — show the Telegram message arriving on phone

SECTION 8 — Activate and live test (47:00 - 55:00)
- Activate the workflow
- Submit a real test through the form
- Watch it run in production mode
- Show the Supabase record, the email, and the Telegram notification

---

## Q&A (55:00 - 75:00)

Open it up. Common questions to prepare for:
- How do I connect my specific form?
- What if I do not have a Supabase account?
- Can I use SMS instead of email?
- How do I stop the sequence when they reply?
- What if the email goes to spam?

Do not go over 75 minutes. If there are more questions, tell people to post in the community or bring them to Bot Clinic.

---

## CLOSE

"Replay will be up in 24 hours. [Link coming]

Implementation Challenge is open until [DATE]. Post your screenshot when you get it running.

Bot Clinic is [DATE] if you get stuck. Bring your broken workflows — not your questions about whether it will work. We fix real problems."

---

## AFTER THE CALL

- Upload recording to course lesson within 24 hours
- Post replay link in community
- Send replay email to all members
- Note the top 3 questions for TROUBLESHOOTING.md update
