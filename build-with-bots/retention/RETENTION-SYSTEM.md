# BUILD WITH BOTS — RETENTION SYSTEM

Version: 1.0
Last updated: 2026-07-22

Do not build custom software for this. Use Whop, n8n, Supabase, Resend, and Telegram.

---

## WHAT WE ARE TRACKING

### Activation Events

A member is activated when they import, activate, and run their first workflow successfully.

Fields to log in Supabase (members table):
- member_id
- email
- whop_member_id
- joined_at
- activated_at (null until first workflow runs)
- first_workflow_name
- activation_source (quick start / community / bot clinic / organic)

### First Workflow Completion

Logged when member submits the activation confirmation form or posts in the challenge thread.

Fields:
- member_id
- workflow_id
- completed_at
- setup_time_hours
- issues_encountered (text)

### Event Attendance

Logged when member attends Build Night or Bot Clinic.

Fields:
- member_id
- event_type (build_night / bot_clinic)
- event_date
- attended (boolean)
- replay_watched (boolean, updated after replay link is clicked)

### Community Participation

Logged when member posts in community. Whop may provide this natively via webhook.

Fields:
- member_id
- post_date
- post_type (question / challenge submission / general)

### Monthly Build Completion

Logged when member submits challenge proof for a given month's build.

Fields:
- member_id
- build_month (e.g., 2026-08)
- workflow_name
- submitted_at
- proof_screenshot_url

### Support Requests

Logged when member posts a support question or replies to an email asking for help.

Fields:
- member_id
- request_date
- issue_summary
- resolved (boolean)
- resolved_at
- resolution_channel (community / email / bot_clinic)

---

## FAILED PAYMENT HANDLING

Sequence when a payment fails:

Day 0: Whop sends automatic failed payment notification to member.
Day 1: n8n sends email via Resend — "Quick heads up on your Bot Lab access."
Day 3: If still unpaid, send second email with direct link to update payment method.
Day 5: If still unpaid, n8n sends Telegram notification to Vince listing unpaid members.
Day 7: Whop automatically restricts access per their dunning settings.

Whop handles the actual access restriction. n8n handles the communication layer.

Do not build a custom dunning system. Use Whop's built-in dunning plus these email touches.

---

## CANCELLATION REASON FORM

Show this form when a member initiates cancellation in Whop (if Whop supports exit survey — confirm).

If Whop does not support native exit survey, trigger via Resend email on cancellation webhook.

Three questions:

1. Why are you cancelling? (select one)
   - I did not have time to implement anything
   - The content did not match what I expected
   - I completed what I came for
   - Too expensive right now
   - Technical issues I could not resolve
   - Other

2. Did you successfully run at least one workflow? (Yes / No)

3. What would have made you stay? (open text, optional)

Log all responses in Supabase (cancellations table).

---

## CANCELLATION SAVE OPTIONS

Option 1 — Pause (offer first):
"You can pause your membership for 30 days. You keep access to everything you have downloaded and can reactivate when you are ready."

Offer this as a Whop option if available. Otherwise note it is a manual process and flag for Vince.

Option 2 — Annual upgrade:
Only offer to members who have been active at least 3 months and have completed at least one build.
"Lock in your current rate for the year and save $594. $2,970/year."
NOTE: Do not publish or offer annual pricing until Vince confirms it is available.

Option 3 — Downgrade to vault-only:
DOES NOT EXIST YET. Flag as potential future option: $27/month vault-only tier with no live events or community.

Option 4 — Let them go:
If they are leaving regardless, thank them, ask one question, do not beg.

---

## ANNUAL UPGRADE PATH

Target: Members who have been active 3+ months and completed at least 2 builds.

Trigger: Manual for now. When tracking is live, trigger automatically at the 90-day mark for qualified members.

Offer:
- Annual membership: $2,970/year (saves $594 vs monthly)
- Immediate access continues
- No change to what they receive

Delivery: Personal email from Vince. Not a broadcast. Mention specific workflows they have completed.

NOTE: Do not activate this path until annual pricing is confirmed by Vince.

---

## MEMBER SURVEYS

Survey 1 — Day 30:
Sent via Resend, triggered by n8n at member_joined_at + 30 days.
Three questions (see Monthly Operating System for questions).

Survey 2 — Day 90:
Same three questions. Different subject line.

Survey 3 — On cancellation:
Cancellation reason form (see above).

All survey responses stored in Supabase.

---

## CHURN TRACKING

Track in Supabase monthly:

- Members at start of month
- New members added
- Cancellations
- Failed payments (not recovered)
- Net members at end of month
- Churn rate = cancellations / members at start of month

Churn thresholds:
- Under 5%: healthy
- 5-10%: watch closely
- Over 10%: investigate immediately

First question when churn exceeds 10%: What is the activation rate? Low activation always precedes high churn.

---

## COHORT TRACKING

Group members by the month they joined.

Track per cohort:
- How many activated within 7 days
- How many completed at least one monthly build
- How many are still active at month 3
- How many are still active at month 6
- Average number of builds completed before cancelling

This data shows whether retention is improving over time as the membership gets better.

---

## MONTHLY RETENTION DASHBOARD SPECIFICATION

Required by: End of Month 1 (once first cohort exists)

Build in: Supabase + simple n8n report to Telegram OR basic Supabase dashboard

Metrics to show:

Summary row:
- Total active members (right now)
- MRR (right now)
- New members this month
- Cancellations this month
- Net change
- Churn rate %

Activation:
- Members who activated this month
- Overall activation rate %
- Average days to activation

Engagement:
- Build Night attendance this month (#  and %)
- Bot Clinic attendance this month (# and %)
- Challenge submissions this month

Health:
- Members at risk (joined 14+ days ago, not activated)
- Failed payments pending

Delivery: n8n cron job runs on the last day of each month and sends the dashboard summary to Vince via Telegram.

Do not build a full web dashboard until there are 50+ members and manual tracking becomes unmanageable.

---

## MINIMUM EVENTS AND DATA FIELDS

Supabase tables required (minimum viable):

members:
- id, whop_member_id, email, name, joined_at, cancelled_at, plan_id, activated_at, activation_workflow

events:
- id, member_id, event_type, event_date, metadata (jsonb)

event_type values:
- activated
- workflow_completed
- build_night_attended
- bot_clinic_attended
- challenge_submitted
- support_requested
- survey_responded
- payment_failed
- payment_recovered
- cancelled
- paused

cancellation_reasons:
- id, member_id, reason_category, ran_workflow, open_feedback, cancelled_at

surveys:
- id, member_id, survey_type, ran_workflow, missing_thing, nps_score, submitted_at

These six tables are enough to run retention tracking for the first 6 months.
