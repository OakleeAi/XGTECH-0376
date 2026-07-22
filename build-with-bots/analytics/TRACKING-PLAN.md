# BUILD WITH BOTS — TRACKING PLAN

Version: 1.0
Last updated: 2026-07-22
Status: SPEC ONLY — do not install tracking tools without Vince approval

---

## WHAT WE ARE TRACKING AND WHY

Every event below answers a specific business question. Do not track for the sake of tracking.

---

## FUNNEL EVENTS

### Landing Page Visits

Why: Know how much traffic the sales page is getting before optimizing anything.
Tool: Plausible Analytics (privacy-first, no cookie banner needed) or Cloudflare Analytics (already available if hosting on CF Workers)
Event name: pageview
Properties: page_path, referrer, utm_source, utm_medium, utm_campaign

### VSL Plays

Why: Know if the video is being watched at all.
Tool: Wistia or Loom (both have play tracking built in). If YouTube, YouTube Studio analytics.
Event name: vsl_play
Properties: timestamp, referrer

### VSL Completion

Why: Know if people are watching long enough to see the offer.
Tool: Wistia (has milestone tracking at 25%, 50%, 75%, 100%)
Event name: vsl_milestone
Properties: milestone_percent, session_id

### Free Joins (Bot Stack)

Why: Know how many people are entering the free funnel.
Tool: Whop webhook on member join — POST to n8n
Event name: free_join
Properties: whop_member_id, email, joined_at, utm_source

### $27 Purchases (Starter Vault)

Why: Know tripwire conversion rate.
Tool: Whop webhook on purchase
Event name: purchase_27
Properties: whop_member_id, email, purchased_at, utm_source

### $297 Purchases (Bot Lab)

Why: Core revenue event. Know conversion rate from free + tripwire.
Tool: Whop webhook on subscription start
Event name: purchase_297
Properties: whop_member_id, email, subscribed_at, utm_source, prior_product (free / $27 / direct)

### $2,997 Applications or Purchases (Build With Me)

Why: High-value pipeline event.
Tool: Application form submission (Typeform or Tally) + webhook
Event name: application_submitted or purchase_2997
Properties: applicant_email, submitted_at, utm_source

### Email Opens

Why: Know if the onboarding sequence is being read.
Tool: Resend (built-in open tracking)
Properties: email_id, member_id, opened_at

### Email Clicks

Why: Know which CTAs in emails are working.
Tool: Resend (built-in click tracking)
Properties: email_id, member_id, link_url, clicked_at

---

## ACTIVATION EVENTS

### Quick Start Completion

Why: Know how many members completed the onboarding path.
Tool: n8n webhook triggered when activation form is submitted
Event name: quick_start_completed
Properties: member_id, completed_at, days_to_complete

### First Workflow Activation

Why: THE most important event. Activated members retain. Unactivated members churn.
Tool: Activation form submission → n8n → Supabase
Event name: first_activation
Properties: member_id, workflow_name, activated_at, days_since_join, setup_time_hours

### Monthly Build Completion

Why: Ongoing engagement signal. Members who complete builds stay longer.
Tool: Challenge thread submission → logged manually or via community webhook
Event name: build_completed
Properties: member_id, build_month, workflow_name, completed_at

### Build Night Attendance

Why: Live event attendance predicts retention.
Tool: Zoom registration/attendance report → manual log to Supabase OR Zoom webhook if available
Event name: build_night_attended
Properties: member_id, event_date, attended (boolean), replay_watched (boolean)

### Bot Clinic Attendance

Why: Members who show up to clinics are engaged. Engagement predicts retention.
Tool: Same as Build Night
Event name: bot_clinic_attended
Properties: member_id, event_date, attended (boolean)

---

## RETENTION EVENTS

### Cancellation

Why: Track churn and reasons.
Tool: Whop cancellation webhook → n8n → Supabase
Event name: cancelled
Properties: member_id, cancelled_at, months_active, builds_completed, reason_category, ran_workflow

### Failed Payment

Why: Distinguish churn from involuntary churn. Different interventions.
Tool: Whop payment failure webhook → n8n → email sequence
Event name: payment_failed
Properties: member_id, failed_at, amount, attempt_number

### Monthly Recurring Revenue

Why: Business health metric. Track weekly.
Tool: Calculated from Whop data (active subscribers × $297)
How: Pull from Whop reporting. If API available, pull via n8n weekly. Log to Supabase.

### Churn Rate

Why: Rate of decline. Threshold triggers investigation.
Tool: Calculated: cancellations this month / active members start of month
How: Monthly n8n calculation → log to Supabase → Telegram report

### Average Membership Duration

Why: LTV proxy. Know how long people stay on average.
Tool: Calculated from member join and cancel dates in Supabase
How: Monthly calculation in n8n

---

## IMPLEMENTATION NOTES

Do not install tracking tools without Vince approval.

Recommended install order:

Phase 1 (before sales page launch):
- Plausible or Cloudflare Analytics on landing page (page views)
- Wistia for VSL (play + milestone tracking)
- Whop webhooks for join, purchase, and cancellation events → n8n → Supabase

Phase 2 (after first 10 members):
- Resend open and click tracking (already in Resend by default)
- Activation form → Supabase logging
- Monthly n8n retention report to Telegram

Phase 3 (after 50 members):
- Cohort analysis in Supabase
- Monthly retention dashboard
- A/B tracking if running tests

---

## WHAT WE ARE NOT TRACKING

- Individual user behavior on the site beyond page views
- Session recordings (not needed at this stage)
- Heatmaps (not needed at this stage)
- Social media metrics (not relevant to this membership funnel)

---

## WHERE DATA LIVES

| Data Type | Tool |
|---|---|
| Member records | Supabase (members table) |
| Event log | Supabase (events table) |
| Email performance | Resend dashboard |
| Funnel analytics | Plausible or Cloudflare Analytics |
| VSL performance | Wistia |
| Revenue | Whop dashboard |
| Retention report | n8n → Telegram (monthly) |
