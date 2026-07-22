# TROUBLESHOOTING — LEAD FOLLOW-UP BOT

Build With Bots — Month 1

Bring unresolved issues to Bot Clinic.

---

## ISSUE 1 — Webhook not receiving data

Symptom: You submit the form but n8n shows no execution.

Causes and fixes:

A) Using test URL with workflow activated — or production URL with workflow NOT activated.
- Test mode uses the test webhook URL (shown when you click "Test workflow")
- Live mode uses the production URL (shown after you click Activate)
- Make sure you are using the right URL for the right mode

B) Form is not sending to the right URL.
- Go to your form's webhook settings and paste the URL again
- Some forms require a manual "test connection" step

C) n8n is not running (self-hosted).
- Check your server: pm2 status or docker ps
- Restart if needed: pm2 restart n8n or docker restart n8n

---

## ISSUE 2 — Email not arriving

Symptom: n8n shows green (workflow ran) but no email in inbox.

Causes and fixes:

A) Email landed in spam.
- Check spam folder first before debugging anything else
- If it is in spam, your sending domain is not verified. Fix DNS records in Resend.

B) Wrong From email address.
- The from address must match a verified domain in your email provider
- You cannot send from gmail.com using Resend — use your own domain

C) SMTP credentials wrong.
- Re-enter credentials in n8n
- For Resend SMTP: host = smtp.resend.com, port = 587, username = resend, password = your API key

D) Anthropic node failed and returned no text.
- Click the failing node in the execution log
- Check if the API key is valid and has credits
- The email node has no content if Claude failed — add error handling (see advanced setup)

---

## ISSUE 3 — Supabase connection error

Symptom: Postgres nodes show red with a connection error.

Causes and fixes:

A) Wrong connection string format.
- Use the pooler URL, not the direct URL
- Format: postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:5432/postgres
- Find it in Supabase: Settings > Database > Connection string > URI (Transaction pooler)

B) Wrong password.
- The database password is set when you create the project
- If you do not know it: Supabase > Settings > Database > Reset database password

C) Table does not exist.
- Run the CREATE TABLE query from SETUP.md Step 1
- Double-check in Supabase Table Editor that the leads table exists

---

## ISSUE 4 — Duplicate leads getting through

Symptom: Same email is in the sequence twice.

Causes and fixes:

A) The unique index was not created.
- Run: CREATE UNIQUE INDEX leads_email_idx ON leads(email);
- This prevents duplicate emails at the database level

B) The dedupe check node is failing silently.
- Click the "Is New Lead?" node in the execution log
- If it is always going to the TRUE branch, the check is not working
- Verify the Supabase query returns the correct result format

---

## ISSUE 5 — Telegram notification not sending

Symptom: Email sends fine but no Telegram message arrives.

Causes and fixes:

A) Wrong chat ID.
- Your chat ID is a number (often negative for groups, positive for direct messages)
- Verify: send a message to your bot, then check api.telegram.org/bot[TOKEN]/getUpdates
- Make sure you messaged the bot first — it cannot initiate conversations until you do

B) Bot token is wrong.
- Copy the token again from @BotFather
- Remove any extra spaces

C) Bot is not a member of the group (if using a group).
- Add the bot to the group as an admin

---

## ISSUE 6 — Claude generating generic or bad messages

Symptom: Emails sound like a robot, do not reference the inquiry, or are blank.

Causes and fixes:

A) Inquiry field is empty.
- Check that your form is mapping the inquiry/message field correctly in the webhook payload
- Open an n8n execution log and look at what data the webhook received

B) Prompt is not receiving the variables.
- Look at the Claude node in the execution log
- Check that the expression syntax is correct: {{ $('Lead Intake Webhook').item.json.body.name }}

C) Claude is returning an error instead of text.
- Check Anthropic console for errors or usage limits
- Make sure the API key has credits

---

## ISSUE 7 — Follow-up sequence not firing

Symptom: Day 1/3/7 follow-ups are not being sent.

Causes and fixes:

A) The schedule trigger is not activated.
- The daily cron trigger (10am) must be part of an activated workflow
- In n8n, both the webhook path and the schedule path need the workflow to be active

B) The SQL query is not matching leads.
- Open a manual test: run the Get Leads Due for Follow-Up node with test mode
- Check the leads table — are leads in it? Is sequence_active = true? Is replied = false?

C) Wrong time logic.
- The query uses NOW() — your Supabase database timezone and n8n timezone need to match
- Or leads were entered less than 24 hours ago

---

## STILL STUCK?

1. Post in the community with a screenshot of the error node output. [Link]
2. Reply to your onboarding email.
3. Bring it to Bot Clinic — [date] at 7pm EST.

Include when posting:
- Which node is failing
- The exact error message (screenshot the red node output)
- What your form payload looks like (remove personal data)
