# FIRST 6 MONTHS — MONTHLY BOT BUILD ROADMAP

Version: 1.0
Last updated: 2026-07-22
Status: Scoped. Month 1 is being built. Months 2-6 are scoped only — do not build until Month 1 is live and tested.

---

## MONTH 1 — LEAD FOLLOW-UP BOT

Business problem: New leads come in and nothing happens for hours. By the time someone follows up, the lead has already moved on or forgotten they reached out.

Desired outcome: Every new lead gets an immediate personalized response, timed follow-ups, and stops receiving messages the moment they reply or book.

Ideal customer: Service business owner running paid ads or getting form submissions. Plumbers, roofers, HVAC, real estate, coaches, consultants.

Required tools:
- n8n (workflow engine)
- Claude API (personalized message generation)
- Telegram (operator notifications)
- Any form tool: Typeform, Tally, JotForm, or webhook from CRM

Estimated operating cost: $5-15/month at moderate lead volume (primarily Claude API calls)

Workflow architecture:
1. Trigger: Webhook receives new lead from form or CRM
2. Dedupe check: Query Supabase or n8n data store to prevent duplicate sequences
3. Immediate message: Claude generates personalized first message, sent via email or SMS
4. Sequence start: Create timed follow-up schedule (Day 1, Day 3, Day 7)
5. Reply detection: Monitor for reply or booking event
6. Stop condition: If reply detected, cancel all pending follow-ups
7. Operator alert: Telegram notification when lead replies
8. Logging: Write lead status and all events to Supabase

Inputs:
- Lead name
- Lead email or phone
- What they inquired about
- Source (which form or ad)

Outputs:
- Immediate personalized response (email or SMS)
- Timed follow-up sequence
- Telegram notification on reply
- Status log in Supabase

Setup time estimate: 90 minutes for someone following the guide

Technical risk: LOW — this is a well-understood pattern with stable n8n nodes

Support burden: MEDIUM — credentials (email/SMS provider) are the most common friction point

Proof of completion: Screenshot of workflow execution log showing at least one lead processed end-to-end

What belongs in the $297 membership:
- The complete workflow.json
- Setup guide for common email providers (Resend, Gmail)
- Prompt templates for personalized messages
- Troubleshooting guide
- Use cases for 3 business types

What would require Build With Me or custom development:
- Custom CRM integration (Salesforce, HubSpot, custom API)
- SMS as primary channel (requires Twilio setup and phone number)
- Multi-step conditional branching based on lead type
- Integration with booking system (Calendly, Acuity) for automatic stop

---

## MONTH 2 — MISSED-CALL TEXT-BACK SYSTEM

Business problem: A potential customer calls, nobody answers, and they call the next business on Google. The missed call costs $50-500+ in lost revenue depending on the industry.

Desired outcome: Every missed call triggers an automatic text within 60 seconds with a personalized message and a call-to-action.

Ideal customer: Local service business — HVAC, plumbing, electricians, salons, med spas, auto shops.

Required tools:
- n8n
- Twilio (phone number + SMS)
- Claude API
- Telegram (operator notification)

Estimated operating cost: $10-30/month (Twilio number + SMS costs + Claude)

Workflow architecture:
1. Trigger: Twilio webhook fires on missed call
2. Lookup: Pull caller history from data store (is this a repeat caller?)
3. Message generation: Claude writes personalized text based on business type and time of day
4. SMS send: Twilio sends text within 60 seconds
5. Reply handling: If caller replies, notify operator on Telegram
6. Log: Record call, text sent, reply status

Inputs:
- Caller phone number
- Call timestamp
- Business phone number called (for multi-location businesses)

Outputs:
- SMS to caller within 60 seconds
- Telegram alert to operator when caller replies
- Log entry

Setup time estimate: 2 hours (Twilio setup adds complexity)

Technical risk: MEDIUM — Twilio setup and number provisioning can cause friction

Support burden: HIGH — SMS deliverability and carrier filtering are common issues

Proof of completion: Screenshot of Twilio log showing SMS sent + n8n execution log

What belongs in the $297 membership:
- Complete workflow.json
- Twilio setup guide
- Prompt templates for 5 business types
- Troubleshooting guide for SMS deliverability

What would require Build With Me:
- Integration with phone system (RingCentral, Grasshopper, custom VoIP)
- Multi-location routing
- Voicemail transcription and response

---

## MONTH 3 — CONTENT REPURPOSING MACHINE

Business problem: Business owners create content once (a video, a podcast, a blog post) and it dies after 24 hours. The same idea could be repurposed into 10 pieces of content but nobody has time to do it.

Desired outcome: Drop in a transcript or video URL. Get back a full week of social content across multiple formats, ready to schedule.

Ideal customer: Coaches, consultants, service providers who create content or do video/podcast interviews.

Required tools:
- n8n
- Claude API
- Telegram or email (delivery)
- Optional: YouTube transcript API, Assembly AI for audio transcription

Estimated operating cost: $3-10/month (mainly Claude API — content repurposing uses larger contexts)

Workflow architecture:
1. Trigger: Webhook with transcript text OR YouTube URL
2. Transcription: If audio/video, pull transcript via API
3. Content generation: Claude generates LinkedIn post, Twitter thread, email newsletter, short-form hook, and long-form article from transcript
4. Formatting: Structure output as separate files or sections
5. Delivery: Send formatted content to Telegram or email
6. Archive: Save to Supabase or Google Drive

Inputs:
- Transcript text OR YouTube URL OR audio file URL

Outputs:
- LinkedIn post
- Twitter/X thread (5-7 tweets)
- Email newsletter section
- 3 short-form hooks
- Optional: long-form blog post

Setup time estimate: 60 minutes

Technical risk: LOW — this is a straightforward Claude prompt chain

Support burden: LOW — minimal external dependencies

Proof of completion: Screenshot of complete content output from a real transcript

What belongs in the $297 membership:
- Complete workflow.json
- Prompt templates for each content format
- Guide for connecting YouTube transcript API
- Guide for Assembly AI (optional audio transcription)

What would require Build With Me:
- Automatic posting to social platforms
- Brand voice training on specific content corpus
- CMS integration (Webflow, WordPress)

---

## MONTH 4 — REVIEW REQUEST BOT

Business problem: Happy customers exist. They never leave reviews because nobody asked at the right moment. Meanwhile, the one angry customer did leave a review.

Desired outcome: Every completed job or transaction triggers an automatic, personalized review request at the right time. Unhappy customers get routed to private feedback instead of Google.

Ideal customer: Local service businesses, e-commerce brands, service providers with repeat customers.

Required tools:
- n8n
- Claude API
- Email (Resend) or SMS (Twilio)
- Telegram (operator alerts)
- CRM or job management software webhook

Estimated operating cost: $5-15/month

Workflow architecture:
1. Trigger: Job marked complete in CRM or form submission
2. Delay: Wait 2-4 hours after job completion (configurable)
3. Satisfaction check: Short one-question survey via email/SMS ("How did we do? Thumbs up or thumbs down")
4. Routing: Thumbs up → send Google review link. Thumbs down → send private feedback form + alert operator.
5. Follow-up: If no response in 24 hours, send one follow-up
6. Log: Record who was asked, when, and what they responded

Inputs:
- Customer name
- Customer email or phone
- Job type or service provided
- Technician name (optional, for personalization)

Outputs:
- Personalized review request
- Private feedback route for unhappy customers
- Telegram alert on negative feedback
- Review link delivery

Setup time estimate: 90 minutes

Technical risk: LOW

Support burden: MEDIUM — CRM webhook setup varies widely

Proof of completion: Screenshot of review request sent and execution log

What belongs in the $297 membership:
- Complete workflow.json
- Review request prompt templates for 5 business types
- Satisfaction routing setup guide
- Google review link generator instructions

What would require Build With Me:
- Review monitoring and response automation
- Multi-platform review requests (Yelp, Facebook, TripAdvisor)
- Custom CRM integration beyond webhook

---

## MONTH 5 — CUSTOMER REACTIVATION ENGINE

Business problem: Past customers who bought once or twice and went quiet. They already know the business. They just have not been contacted. Most businesses lose 20-40% of past customers to pure neglect.

Desired outcome: Identify dormant customers, send a personalized reactivation message, track who responds, and remove non-responders from the sequence automatically.

Ideal customer: Any business with a customer database — salons, service providers, e-commerce, coaches.

Required tools:
- n8n
- Claude API
- Supabase (customer database query)
- Email (Resend) or SMS (Twilio)
- Telegram (operator reporting)

Estimated operating cost: $10-25/month depending on list size

Workflow architecture:
1. Trigger: Scheduled cron — run weekly
2. Query: Pull customers from Supabase who have not purchased in 60+ days (configurable)
3. Dedupe: Skip customers already in active sequence
4. Message generation: Claude generates personalized reactivation message based on last purchase
5. Send: Email or SMS outreach
6. Response tracking: Monitor for reply or purchase
7. Stop condition: Remove from sequence on response or purchase
8. Reporting: Weekly summary to Telegram showing how many contacted, how many responded

Inputs:
- Customer database with last purchase date and purchase history

Outputs:
- Personalized reactivation messages
- Weekly operator report
- Updated customer status in database

Setup time estimate: 2-3 hours (database connection setup)

Technical risk: MEDIUM — Supabase query setup and customer data structure varies

Support burden: MEDIUM

Proof of completion: Screenshot of sequence running against real customer data

What belongs in the $297 membership:
- Complete workflow.json
- Supabase schema for customer tracking
- Reactivation prompt templates for 5 business types
- Frequency and timing guide

What would require Build With Me:
- Integration with specific POS or CRM systems
- SMS at scale (volume pricing)
- Advanced segmentation by purchase type or customer value

---

## MONTH 6 — DAILY BUSINESS REPORTING BOT

Business problem: Business owners do not have a clear picture of how their business is performing without manually checking 4-6 different dashboards. By the time they see a problem, it is already a week old.

Desired outcome: Every morning, an automated report lands on Telegram with the key metrics for all connected business systems. One message. Everything that matters.

Ideal customer: Business owners with multiple revenue streams, locations, or team members. Operators who want to know before their team does.

Required tools:
- n8n
- Claude API
- Supabase (data aggregation)
- Telegram (report delivery)
- Optional: Stripe, Google Analytics, CRM APIs

Estimated operating cost: $3-8/month

Workflow architecture:
1. Trigger: Cron job — 7am daily
2. Data pull: Query all connected data sources (Supabase, Stripe, CRM, etc.)
3. Aggregation: Compile metrics into structured data object
4. Report generation: Claude formats report in plain language with highlights and anomalies
5. Delivery: Send formatted report to Telegram
6. Archive: Store daily report in Supabase for trend tracking

Inputs:
- Connected data sources (whatever the operator uses)

Outputs:
- Daily Telegram message with:
  - Revenue (day / week / month)
  - Lead count
  - Conversion rate
  - Open support issues
  - Any anomalies or flags
  - One-sentence summary

Setup time estimate: 2-3 hours (depends on number of data sources connected)

Technical risk: MEDIUM-HIGH — each data source connection adds complexity

Support burden: HIGH — most support will be around connecting specific tools

Proof of completion: Screenshot of morning report delivered to Telegram with real data

What belongs in the $297 membership:
- Complete workflow.json with Supabase + Stripe connectors
- Guide for adding additional data sources
- Prompt templates for report formatting
- Anomaly detection configuration

What would require Build With Me:
- Custom dashboard UI
- Slack or email delivery
- Advanced anomaly alerting
- Integration with 5+ data sources
- Team member reports (different reports per role)
