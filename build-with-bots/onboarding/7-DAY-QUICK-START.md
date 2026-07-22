# 7-DAY PAID MEMBER QUICK START

Version: 1.0
Last updated: 2026-07-22

Required outcome: A paid member imports, activates, and runs their first workflow within 7 days.

Activation event definition: Member successfully imports a workflow into n8n, activates it, and it completes at least one real execution.

---

## DAY 0 — WELCOME EMAIL

Subject: You are in. Start here.

---

Welcome to The Bot Lab.

Here is what to do right now — before you touch anything else.

Step 1: Join the community. [Link]
Step 2: Open the Quick Start path. [Link]
Step 3: Read this in order. Do not skip.

The Quick Start takes about 45 minutes across 7 days.

By Day 7 you will have a working AI workflow running inside your business.

If you get stuck at any point, post in the community or reply to this email. Bot Clinic runs every month for live troubleshooting.

See you inside.

— Vince

---

## DAY 1 — STACK SETUP EMAIL

Subject: Day 1 — Set up your two tools (takes 20 minutes)

---

Today's job: Get your two tools ready.

You need two things:

1. An Anthropic account (for Claude)
   - Go to console.anthropic.com
   - Create an account
   - Add a payment method (you will need an API key)
   - Generate an API key and save it somewhere safe

2. An n8n account
   - Go to n8n.io
   - Sign up for a free cloud account OR install n8n on your server
   - If you already have n8n running, you are done

That is it for today. Do not open the workflows yet.

Why n8n and not Zapier or Make?

n8n gives you full control. You can run it on your own server, connect to any API, and the workflows we build are yours — not locked into a platform that can change its pricing on you.

Tomorrow: We import your first workflow.

— Vince

---

## DAY 2 — IMPORT EMAIL

Subject: Day 2 — Import your first workflow

---

Today's job: Import the workflow.

Go to your Bot Lab member area and download the current month's workflow.json file. [Link]

Then:

1. Open n8n
2. Click the + button to create a new workflow
3. Click the three dots (top right) > Import from file
4. Select the workflow.json you downloaded
5. The workflow opens — do not activate it yet

You will see some nodes with red warning signs. That is normal. Those are the credential placeholders. We fill those in tomorrow.

Post in the community when you have the workflow imported. [Link]

— Vince

---

## DAY 3 — ACTIVATION EMAIL

Subject: Day 3 — Connect your credentials and run it

---

Today's job: Connect your API keys and run the workflow for the first time.

Open the workflow in n8n.

For each node with a red warning:
1. Click the node
2. Click "Create new credential" or select an existing one
3. Enter your API key
4. Save

The SETUP.md in the download folder lists exactly which credentials you need and where to get them. [Link]

Once all credentials are green:

1. Click "Test workflow" (not Activate yet)
2. The workflow runs in test mode
3. You should see data flowing through each node

If it runs without errors, click Activate.

Activation means the workflow is live and will fire when the trigger condition is met.

Post your screenshot of the first successful run in the community. [Link to challenge thread]

— Vince

---

## DAY 5 — TROUBLESHOOTING EMAIL

Subject: Day 5 — Stuck? Most common issues and fixes

---

If your workflow is running, skip this email and enjoy.

If you are stuck, here are the four things that break 90% of setups:

1. Wrong API key
   - Go back to the credential and re-paste. Watch for extra spaces.

2. Webhook URL not saved
   - Copy the webhook URL from n8n and re-paste it into the sending service.

3. Wrong node version
   - Make sure your n8n is up to date. Some nodes changed in recent versions.

4. Test mode vs live mode
   - Some nodes behave differently in test mode. Try running with real data.

The TROUBLESHOOTING.md file in your download covers all of these in detail. [Link]

If none of that fixes it, post in the community with a screenshot of the error. [Link]

Bot Clinic is [date]. Bring your error there for live help.

— Vince

---

## DAY 7 — IMPLEMENTATION CHECK EMAIL

Subject: Day 7 — Is it running?

---

One week in. Simple check.

Is your workflow activated and running? Yes or no.

If yes — nice work. That is the hard part done. Fill out the activation form so we can track your progress and make sure you have everything you need. [Link]

If no — reply to this email and tell me where you got stuck. I will personally respond with the fix or get you into the next Bot Clinic.

Either way, reply to this email. I want to know.

The next monthly build drops [date]. Members who have activated their first workflow are ready for it. Members who have not are going to struggle with the next one.

Get it running this week.

— Vince

---

## TELEGRAM / COMMUNITY WELCOME POST

Post this in the community when a new member joins.

---

Welcome [NAME].

You just joined [X] other operators who are building AI systems into their businesses.

Your first job: Follow the 7-Day Quick Start. [Link]

That path takes you from "I have the login" to "I have a working workflow" in one week.

If you get stuck anywhere, post here or save this date for Bot Clinic: [date].

Glad you are here.

---

## FIRST-WIN CHECKLIST

A member has completed the Quick Start when ALL of the following are true:

- [ ] Community joined
- [ ] Anthropic account created
- [ ] n8n account created or existing
- [ ] Current month's workflow.json downloaded
- [ ] Workflow imported into n8n
- [ ] Credentials connected
- [ ] Test run completed successfully
- [ ] Workflow activated (live)
- [ ] At least one real execution completed
- [ ] Screenshot posted in community challenge thread

---

## ACTIVATION CONFIRMATION FORM

Collect via Typeform, Tally, or native Whop form.

Fields:
- Name
- Email
- Which workflow did you activate?
- What business is it running in?
- How long did setup take? (under 1 hour / 1-2 hours / 2-4 hours / over 4 hours)
- What was the hardest part?
- Do you have any suggestions for improving the setup guide?

Submit button: Submit and confirm my activation

On submission: trigger n8n workflow to log activation event in Supabase and send a Telegram notification to Vince.

---

## "I AM STUCK" SUPPORT ROUTE

When a member is stuck, route them through this path in order:

1. Check TROUBLESHOOTING.md — 80% of issues are covered there.
2. Post in community — peer help is fast and good.
3. Reply to Day 5 or Day 7 email — Vince personal response within 24 business hours.
4. Bot Clinic — live diagnosis, runs Week 4 of every month.
5. Build With Me — if their setup is custom enough to require a full build, route to $2,997 offer.

Do not offer free 1:1 outside of Bot Clinic. That is not in the membership.
