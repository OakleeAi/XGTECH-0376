# BOT CLINIC AGENDA — MONTH 1: LEAD FOLLOW-UP BOT

Build With Bots — Month 1
Format: Live Zoom screen share
Target length: 30-45 minutes

---

## BEFORE THE CLINIC

- Collect issues from community post (posted Monday of Week 4)
- Group issues by category: credentials, webhook, email, Claude, Supabase, Telegram
- Identify the 3-4 most common issues
- Have TROUBLESHOOTING.md open as reference

---

## INTRO (0:00 - 2:00)

"Clinic is for problems, not questions.

If you want to know if something will work, that is a question — post it in the community.

If you have tried something and it is not working, that is a problem — bring it here.

Let's go through the issues you submitted."

---

## COMMON ISSUES SECTION (2:00 - 30:00)

Work through submitted issues from the community post.

Format for each:
1. State the issue out loud
2. Share screen if needed (ask member to share or reproduce yourself)
3. Diagnose: credential issue, data issue, or logic issue
4. Fix it live
5. Confirm it works
6. Note it for TROUBLESHOOTING.md

Expected common issues for Month 1:

Issue: Email going to spam
Diagnosis: Sending domain not verified in Resend
Fix: Walk through DNS record setup live

Issue: Webhook not receiving data
Diagnosis: Using test URL with live workflow activated, or vice versa
Fix: Show the difference, reconnect form to correct URL

Issue: Supabase connection error
Diagnosis: Using direct connection URL instead of pooler URL
Fix: Show where to find the pooler URL in Supabase settings

Issue: Claude returning empty or generic response
Diagnosis: Form fields not mapping to the right variable names in the prompt
Fix: Open execution log, show what the webhook received, fix the mapping

Issue: Duplicate leads getting through
Diagnosis: Unique index not created on email column
Fix: Run the CREATE UNIQUE INDEX command live

---

## OPEN FLOOR (30:00 - 40:00)

"Anyone have something not covered yet?"

Take live questions. If something would take more than 5 minutes to diagnose, ask them to screen share. If it requires a full rebuild, schedule a follow-up or tell them to post in community with more detail.

---

## CLOSE (40:00 - 45:00)

"Updates to TROUBLESHOOTING.md from tonight will be in your member area by [DATE].

Month 2 drops [DATE] — Missed Call Text-Back System. Different tool (Twilio), similar pattern.

If you are still stuck after tonight, post in community with the exact error message and I will respond."

---

## AFTER THE CLINIC

- Upload recording to course lesson
- Update TROUBLESHOOTING.md with anything new
- Respond to any outstanding community issues within 24 hours
- Log attendance in Supabase events table
