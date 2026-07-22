# LIVE WORKSHOP SCRIPT

Title: How to Build an AI Employee That Works From Your Phone
Target length: 45-60 minutes
Format: Live Zoom or Telegram live — screen share + face cam
Last updated: 2026-07-22

Rules: Deliver a real usable result before presenting the offer. No pitch before the value.

---

## PRE-WORKSHOP SETUP

- n8n open with Lead Follow-Up Bot ready but not yet built
- Telegram bot running and visible on phone
- Screen share tested
- Recording confirmed on
- Registration link distributed 48 hours before
- Reminder email sent morning of workshop

---

## HOOK (0:00 - 2:00)

"Quick question before we start.

How many of you spent money on AI tools in the last 12 months?"

[Pause for chat responses]

"And how many of those tools are actively doing something useful in your business right now?"

[Pause]

"That gap — between what you paid for and what is actually working — is exactly what we are fixing today.

By the end of this session, you are going to have something running. Not a demo. Not a tutorial you will watch and forget. Something that actually does a job in your business.

Let's go."

---

## PROBLEM (2:00 - 6:00)

"Here is what most people do with AI.

They see a tweet. They sign up for a tool. They watch a demo. They get excited. They do nothing.

Two weeks later, there is a new tool. Repeat.

The average business owner is paying for five AI subscriptions they barely use. They are no more automated than they were a year ago.

The problem is not the tools. The tools are good. The problem is that nobody ever sat down with them and built something that actually ran.

That is what operators do differently.

Operators do not collect tools. They install systems.

Today I am going to show you what that looks like — and you are going to build a piece of one before this call ends."

---

## FALSE BELIEFS (6:00 - 10:00)

"Before we build anything, I want to kill three things I hear constantly.

Number one: You need to know how to code.

No. n8n is a visual drag-and-drop workflow builder. The hardest thing you will do today is paste an API key.

Number two: AI is going to do everything for you automatically.

No. AI is a brain. It needs a body. That body is a workflow that connects it to your actual business systems. Without that, it is just a very smart chat window.

Number three: You need to hire someone to build this.

No. You need two hours and a setup guide. If you hire someone before you understand how this works, you will be dependent on them forever and have no idea if they built it right.

The businesses winning with AI right now are the ones where the owner understood it well enough to set it up themselves — or at least supervise it.

Let's build."

---

## LIVE SIMPLIFIED BOT BUILD (10:00 - 30:00)

"We are going to build a simplified Lead Follow-Up Bot right now.

When a new lead comes in, it sends an immediate personalized response. That is it. We are not building the full timed sequence today — just the first message.

Here is what we need:
- An n8n account (free)
- A Claude API key (from Anthropic)
- A test form submission

Let me share my screen."

[Screen share: n8n interface]

Step 1 — Create new workflow
"Click the plus button. New workflow."

Step 2 — Add webhook trigger
"Drag in a Webhook node. This is where leads come in. Copy this URL — you will put it in your form."

Step 3 — Add Claude node
"Add an HTTP Request node — or if you have the Anthropic node installed, use that. We are going to send the lead data to Claude and ask it to write a personalized first response."

Step 4 — Build the prompt
"This is where most people overthink it. The prompt is simple."

[Type out prompt live]:
"You are a friendly, professional assistant for [BUSINESS NAME]. A new lead just reached out. Their name is {{lead_name}} and they asked about {{inquiry_topic}}. Write a warm, personalized first response in under 150 words. Do not sound like a robot. Sound like a real human who is excited to help them."

Step 5 — Add Send Email node
"Now we take Claude's response and send it. I am using Resend here. Takes 2 minutes to connect."

Step 6 — Test it
"I am going to submit a test form right now. Watch what happens."

[Submit test form — live]
[Show execution log — lead received, Claude generated response, email sent]

"That is it. From lead form submission to personalized email in under 3 seconds.

Without this, that lead sits in an inbox until someone checks it. Which might be tomorrow. By then they have already emailed your competitor.

What you just watched took 20 minutes to build from scratch. The full version with timed follow-ups and reply detection takes about 90 minutes."

---

## FIRST WIN MOMENT (30:00 - 33:00)

"Some of you are already copying what I just did. Good.

If you want the complete workflow — the one with timed follow-ups, reply detection, and Telegram notifications — that is inside The Bot Lab.

But even what we just built today? That is a real win. That is one less thing your team has to do manually.

Take a screenshot of your n8n workflow. You built that."

---

## WHAT THE SIMPLE BOT CANNOT DO ALONE (33:00 - 37:00)

"Here is the thing about what we just built.

It sends the first message. But what happens on Day 3 if they did not respond? What happens when they do reply — who is tracking that? What if the same person submits twice?

A one-node workflow solves one problem. An operating system solves a category of problems.

That is what The Bot Lab is building month by month.

Month 1: Lead follow-up — full sequence.
Month 2: Missed call text-back.
Month 3: Content repurposing.
Month 4: Review requests.
Month 5: Customer reactivation.
Month 6: Daily business reporting.

By the end of six months, your business runs differently than it does today."

---

## THE FULL BOT LAB OPERATING SYSTEM (37:00 - 43:00)

"Here is what members get.

[Walk through the offer — same as sales page sections: what drops week 1, Build Night week 2, challenge week 3, clinic week 4]

The community is not a Facebook group. It is operators posting their builds and helping each other debug.

Bot Clinic is not office hours where I answer generic questions. It is live troubleshooting with screen share. You bring your broken workflow. We fix it together.

And the vault keeps growing. Every month's build stays in there. Members who join in month 6 get everything from months 1 through 6 on day one."

---

## OFFER (43:00 - 47:00)

"$297 a month.

No contracts. Cancel anytime.

Here is what you get starting today: the full course library, 6 downloadable workflows you can import right now, prompt packs, SOUL.md starter files, community access, and the first month's build dropping on [date].

The link is in the chat.

I am going to keep the call open for questions. Join while you have the momentum — the people who do something right after a live call are the ones who actually get results. The people who say 'I'll think about it' are still thinking about it six months from now."

[Post link in chat]

---

## GUARANTEE (47:00 - 49:00)

"One more thing before questions.

Complete the Quick Start in your first 7 days. Show up to or watch the Build Night. If the workflow still does not run by day 30, bring it to Bot Clinic and I will personally fix it with you or refund your first month.

I am not guaranteeing you will double your revenue. I am guaranteeing the bot will run.

That is the only honest guarantee to make — and I stand behind it."

---

## FAQ / Q&A (49:00 - 60:00)

Run live Q&A. Common questions to prepare for:

Q: Do I need to know how to code?
A: No. Everything is visual.

Q: What tools do I need to buy?
A: Claude API (pay as you go, starts around $5/month) and n8n (free tier available). Most builds cost under $20/month to run.

Q: What if I fall behind?
A: Everything stays in the vault. You go at your own pace. The community is there every day.

Q: What is the difference between this and Build With Me?
A: Bot Lab is education and templates. You do the installation. Build With Me is me building a custom system for your specific business. Different product, different price.

Q: Can I cancel anytime?
A: Yes. No contract.

---

## POST-WORKSHOP FOLLOW-UP

Send within 30 minutes of workshop ending:

Subject: Workshop replay + join link

---

Great session today.

The replay is here: [link]

What we built today was the simplified version. The full Lead Follow-Up Bot — timed sequences, reply detection, Telegram notifications — is inside The Bot Lab.

Join link: [link]

The next monthly build drops [date]. If you join before then, you will have everything in the vault plus the new build when it lands.

See you inside.

— Vince
