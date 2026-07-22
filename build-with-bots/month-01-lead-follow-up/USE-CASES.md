# USE CASES — LEAD FOLLOW-UP BOT

Build With Bots — Month 1

Three real business types this works for right now.

---

## USE CASE 1 — LOCAL HOME SERVICE (ROOFING, HVAC, PLUMBING)

Situation: A homeowner fills out a "Get a Free Estimate" form on a Google Ad landing page. It is 9pm on a Friday. Nobody is in the office.

Without the bot: Lead sits in an email inbox until Monday morning. Homeowner already called the next company on Google by Saturday.

With the bot:
- Form submits → webhook fires → Claude reads the inquiry
- 8 seconds later: personalized email arrives
- "Hi Sarah, thanks for reaching out about your roof damage from last week's storm. We cover your area and our schedule opens up Thursday. Reply here and I will get you on the calendar."
- If no reply: Day 1 check-in, Day 3 with one tip about storm damage documentation for insurance, Day 7 soft close
- When Sarah replies: sequence stops, Telegram notification fires

Result: Response in 8 seconds instead of 3 days. Lead is not lost.

Setup notes for this use case:
- Form: Gravity Forms or Tally with webhook
- Prompt: Use the roofing prompt template in PROMPTS.md
- Reply detection: Manual (check inbox, update Supabase) until you set up email webhooks

---

## USE CASE 2 — ONLINE COACH OR CONSULTANT

Situation: Someone fills out an application or opt-in for a discovery call. They heard a podcast, went to the website, submitted.

Without the bot: Application sits. Coach is in a session. By the time they respond, the energy from the podcast is gone.

With the bot:
- Application submits → webhook fires → Claude reads their answers
- Immediate response: personal, references what they said in the form
- "Hey Marcus, I read through your application. The part about [specific thing they mentioned] stood out to me. I want to make sure I can actually help — reply with one sentence about where you are stuck right now and I will take a look before we talk."
- If no reply: follow-up sequence runs
- When Marcus replies: sequence stops, coach gets Telegram notification with the conversation context

Result: The most interested leads get a personal-feeling response in seconds. Coach spends time on qualified conversations, not cold follow-up.

Setup notes for this use case:
- Form: Typeform (good for longer application forms with conditional logic)
- Prompt: Use the coaching prompt template in PROMPTS.md
- Tip: Add an inquiry field that maps to their biggest challenge — Claude uses this for personalization

---

## USE CASE 3 — REAL ESTATE AGENT OR MORTGAGE BROKER

Situation: A buyer clicks a "Calculate My Payment" tool or fills out a home search form. They are early in the research phase. Nobody follows up for 2 weeks.

Without the bot: By the time the agent calls, the buyer has already committed to a Zillow agent.

With the bot:
- Form submits → webhook fires → Claude reads the inquiry type (buyer search, seller estimate, rate check)
- Immediate response tailored to their stage
- Day 1: one relevant fact about the current market (not a sales pitch)
- Day 3: resource relevant to their stage (first-time buyer checklist, seller's guide, etc.)
- Day 7: soft CTA to schedule a call with no pressure close

Result: Buyers who are researching stay in contact with the agent who responded. When they are ready to move, they go back to whoever helped them.

Setup notes for this use case:
- Form: Any IDX or website form with webhook support
- Prompt: Customize inquiry type in the prompt — "buyer search", "seller estimate", "rate question" should generate different messages
- Note: Check compliance with your state's real estate advertising rules before sending automated messages

---

## OTHER BUSINESS TYPES THAT WORK

This bot works for any business where:
- Someone fills out a form expressing interest
- There is a time gap between form submission and human response
- The follow-up message benefits from being relevant to what they asked

Works well: Med spas, salons, insurance agents, financial advisors, agencies, SaaS trials, event registrations, membership sites

Does not work well: E-commerce (different flow — use abandoned cart tools), brick-and-mortar walk-in businesses (no lead form), regulated industries with strict communication compliance requirements (consult your compliance rules before using)
