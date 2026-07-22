# BUILD WITH BOTS — MONTHLY OPERATING SYSTEM

Version: 1.0
Last updated: 2026-07-22

The recurring promise: Install One Working AI System Into Your Business Every Month.

This document is the repeatable system that fulfills that promise every month without Vince having to rebuild it from scratch.

---

## WEEK 1 — BOT BUILD RELEASE

Goal: Members have the workflow, setup guide, and prompts in hand by Monday morning.

Checklist:

- [ ] workflow.json exported from n8n and tested in clean environment
- [ ] SETUP.md complete with step-by-step instructions
- [ ] REQUIRED-TOOLS.md lists every account and API key needed
- [ ] COST-BREAKDOWN.md shows real monthly cost estimate
- [ ] PROMPTS.md includes all Claude/AI prompts used in the workflow
- [ ] TROUBLESHOOTING.md covers the top 5 failure points
- [ ] USE-CASES.md shows 3 real business types this works for
- [ ] CHALLENGE.md defines the 30-day implementation challenge
- [ ] Folder zipped and uploaded to Bot Lab course lesson
- [ ] Release post drafted and scheduled in community
- [ ] Release email drafted and scheduled in Resend
- [ ] Telegram notification sent to members via Tigre
- [ ] Pinned community post updated with new month's materials

Release email goes out: Monday, 8am local (Vince's timezone)
Community post goes live: Monday, 8am
Telegram ping: Monday, 8am

---

## WEEK 2 — LIVE BUILD NIGHT

Goal: Members watch a live build, ask questions, and leave with the workflow running.

Checklist:

- [ ] BUILD-NIGHT-AGENDA.md finalized 48 hours before
- [ ] Zoom or Telegram live confirmed and link distributed
- [ ] Screen share tested (n8n + Telegram bot visible)
- [ ] Real test data prepared (not fake screenshots)
- [ ] Recording software confirmed on
- [ ] Community post with link sent 24 hours before
- [ ] Reminder email sent morning of Build Night
- [ ] Reminder Telegram sent 1 hour before
- [ ] Build Night runs (target 60-75 minutes)
- [ ] Recording uploaded to course within 24 hours
- [ ] Follow-up email sent with recording link
- [ ] Community post updated with recording link

Build Night day: Wednesday of Week 2, 7pm EST (confirm with Vince each month)

---

## WEEK 3 — IMPLEMENTATION CHALLENGE

Goal: Members submit proof they have the workflow running.

Checklist:

- [ ] CHALLENGE.md published with clear submission instructions
- [ ] Submission form or community thread created
- [ ] Mid-week check-in post sent to community
- [ ] Mid-week Telegram reminder sent
- [ ] Challenge closes end of Week 3 (Sunday)
- [ ] Winner(s) acknowledged in community
- [ ] Activation count logged in retention dashboard

Challenge format: Post a screenshot of the workflow running with a real result. No fake data.

---

## WEEK 4 — BOT CLINIC

Goal: Members who are stuck get unblocked. Problems diagnosed live.

Checklist:

- [ ] BOT-CLINIC-AGENDA.md updated with known issues from week 3
- [ ] Community post asking members to submit issues by Tuesday
- [ ] Clinic scheduled and link distributed
- [ ] Recording software confirmed on
- [ ] Clinic runs (target 30-45 minutes)
- [ ] Recording uploaded within 24 hours
- [ ] Most common issues added to TROUBLESHOOTING.md
- [ ] Month retrospective: what worked, what did not

Bot Clinic day: Wednesday of Week 4, 7pm EST

---

## MONTHLY MEMBER COMMUNICATION SCHEDULE

| Day | Channel | Message |
|---|---|---|
| Month start Monday 8am | Email | Release email with workflow and setup guide |
| Month start Monday 8am | Community | Release post with download link |
| Month start Monday 8am | Telegram | Ping: new bot build is live |
| Week 2 Tuesday | Community | Build Night reminder post |
| Week 2 Wednesday morning | Email | Build Night reminder |
| Week 2 Wednesday 6pm | Telegram | 1-hour before reminder |
| Week 2 Wednesday 7pm | Live | Build Night |
| Week 2 Thursday | Email | Recording link |
| Week 3 Monday | Community | Challenge launch post |
| Week 3 Wednesday | Community | Mid-challenge check-in |
| Week 3 Sunday | Community | Challenge closes |
| Week 4 Monday | Community | Bot Clinic submission request |
| Week 4 Wednesday morning | Email | Bot Clinic reminder |
| Week 4 Wednesday 7pm | Live | Bot Clinic |
| Week 4 Thursday | Email | Recording + month wrap-up |
| Last day of month | Internal | Retention review |

---

## MONTHLY ASSET CHECKLIST

Required before Month N releases:

- [ ] workflow.json — tested, clean credential placeholders
- [ ] README.md — overview and what the bot does
- [ ] SETUP.md — step-by-step install guide
- [ ] REQUIRED-TOOLS.md — accounts and API keys needed
- [ ] COST-BREAKDOWN.md — real cost estimate
- [ ] PROMPTS.md — all prompts used
- [ ] TROUBLESHOOTING.md — top 5 failure points
- [ ] USE-CASES.md — 3 real business types
- [ ] CHALLENGE.md — 30-day challenge spec
- [ ] BUILD-NIGHT-AGENDA.md — live session plan
- [ ] BOT-CLINIC-AGENDA.md — clinic plan
- [ ] RELEASE-POST.md — community release post (copy-paste ready)
- [ ] RELEASE-EMAIL.md — email sequence (copy-paste ready)

All assets due: 72 hours before Monday release.

---

## RECORDING AND REPLAY PROCESS

1. Record Build Night and Bot Clinic via Zoom or OBS.
2. Export MP4.
3. Upload to course lesson in Whop within 24 hours.
4. Add replay link to community post.
5. Send replay email to members who did not attend (segment by attendance — when tracking is live).
6. Archive recording to Google Drive or Dropbox as backup.

---

## COMMUNITY POST TEMPLATES

### Release Post

New bot build is live.

[Month] — [Bot Name]

This one [one sentence on what the business problem is].

Inside your member area right now:
- workflow.json (import directly into n8n)
- Step-by-step setup guide
- Prompts
- Troubleshooting guide

Build Night is [date] at 7pm EST. I will build it live and take questions.

[Link to lesson]

---

### Build Night Reminder

Build Night is tomorrow.

[Month] — [Bot Name] — live build and Q&A.

[Date] at 7pm EST.

Bring your questions. I will be sharing my screen and building it start to finish.

[Zoom/Telegram link]

---

### Challenge Launch

The [Month] Implementation Challenge is open.

Install the [Bot Name], run it on a real task, and post your screenshot here.

Best submission gets [acknowledgment or simple prize if applicable].

Challenge closes [date].

Instructions: [link to CHALLENGE.md]

---

### Bot Clinic Reminder

Bot Clinic is [date] at 7pm EST.

If you are stuck on this month's bot or any previous build, post your issue below before Tuesday and I will address it live.

No question is too basic.

[Zoom/Telegram link]

---

## MEMBER SUBMISSION PROCESS

Implementation Challenge submissions:

1. Member posts screenshot in community challenge thread.
2. Screenshot must show the workflow running with a real output (not test data).
3. Tag includes name and business type.
4. Vince or moderator acknowledges within 24 hours.
5. Activation event logged in Supabase (when tracking is live).

---

## SUPPORT BOUNDARIES

What is covered in membership:

- Setup help for the current month's bot build
- Setup help for any previous bot build in the vault
- Bug reports on workflow.json files (Vince reviews and patches)
- Bot Clinic Q&A (live, once per month)
- Community peer support

What is NOT covered:

- Custom development or modifications to workflows
- Integration with tools not listed in REQUIRED-TOOLS.md
- Business strategy advice beyond the bot implementation
- 1:1 support outside of Bot Clinics

Custom work is Build With Me ($2,997+). Do not offer it for free in community.

---

## CANCELLATION SAVE PROCESS

When a member cancels or is at risk of cancelling:

Step 1 — Pause offer.
"Before you go — you can pause your membership for one month instead of cancelling. You keep access and can come back without losing your spot."

Step 2 — Identify the gap.
Ask one question: "What was missing?" Do not argue. Listen.

Step 3 — If they stayed less than 7 days and never activated:
Offer to personally walk them through the first workflow setup. One session. Then let them decide.

Step 4 — If they completed at least one build:
Acknowledge the win. Ask what would need to be different to stay.

Step 5 — If they want the annual upgrade before cancelling:
Offer $2,970/year (saves $594). Only offer after they've been active at least 3 months.

Step 6 — If they are leaving regardless:
Thank them. Ask for one sentence of feedback. Do not beg.

---

## FEEDBACK SURVEY

Send at:
- Day 30 (after first month)
- Day 90 (after third month)
- Cancellation trigger

Three questions only:

1. Have you successfully run at least one workflow from Build With Bots? Yes / No
2. What is the biggest thing missing right now? (open text)
3. How likely are you to recommend Build With Bots to another business owner? 1-10

Results logged in Supabase members table (when live).

---

## MONTHLY RETENTION REVIEW

Run last day of every month.

Pull these numbers:
- New members this month
- Cancellations this month
- Net change
- Monthly recurring revenue (MRR)
- Activation rate (% who completed first workflow)
- Build Night attendance
- Bot Clinic attendance
- Challenge submissions
- Support requests opened

Ask these questions:
- What was the most common support issue this month?
- Did anyone cancel who could have been saved?
- What would have made the bot build easier to install?
- What does next month's build need to improve on this month?

---

## METRICS TO TRACK

Monthly:
- MRR
- New members
- Cancellations
- Churn rate (%)
- Activation rate (members who ran first workflow / total members)
- Challenge completion rate
- Build Night attendance rate
- Bot Clinic attendance rate

Per bot build:
- Number of members who imported the workflow
- Number who confirmed it running
- Most common setup errors
- Average time to first successful run

Health thresholds:
- Churn above 10%/month = retention problem, investigate immediately
- Activation below 30% = onboarding problem, fix before next release
- Challenge completion below 15% = complexity problem, simplify next build
