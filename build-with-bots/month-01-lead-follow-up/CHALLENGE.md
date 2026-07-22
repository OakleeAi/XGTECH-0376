# MONTH 1 IMPLEMENTATION CHALLENGE

Build With Bots — Month 1: Lead Follow-Up Bot

---

## THE CHALLENGE

Install the Lead Follow-Up Bot and get it running with real data.

---

## WHAT YOU NEED TO DO

1. Import lead-follow-up-bot.json into n8n
2. Connect your credentials (Anthropic, Supabase, email, Telegram)
3. Set up your form with the webhook URL
4. Submit a real (or realistic test) lead through your form
5. Confirm the workflow ran end-to-end:
   - Lead logged in Supabase
   - Personalized email received at the lead's inbox
   - Telegram notification fired
6. Post your screenshot in the challenge thread

---

## WHAT TO SCREENSHOT

Screenshot the n8n execution log showing:
- All nodes green (no red)
- The Lead Intake Webhook node showing received data
- The Send First Email node showing success

One screenshot is enough. You do not need to show the email content.

---

## WHERE TO SUBMIT

Post in the community challenge thread: [Link]

Include:
- Your screenshot
- One sentence about what business type you are running this for
- Optional: What was the hardest part of the setup?

---

## DEADLINE

[End of Week 3 — specific date added at month start]

---

## WHAT YOU GET

- Your build gets acknowledged in the community
- You are marked as activated in the membership system (which matters for the Install Guarantee)
- You will be featured in the Month 1 wrap post if you share details
- You are eligible for the Install Guarantee

---

## THE INSTALL GUARANTEE

If you complete this challenge and the workflow still does not work properly, you are eligible for the Install Guarantee.

How it works:
1. Post your issue in Bot Clinic [Date]
2. We diagnose it live together
3. If we cannot get it running during the clinic, Vince reviews your setup personally
4. If it still cannot be made operational after that, your first month is refunded

The guarantee covers the workflow running correctly. It does not cover your business results.

---

## TESTING MODE NOTE

If you do not have a real form or real leads yet, you can satisfy the challenge with a test submission.

Use this test payload (send via Postman or curl to your webhook URL):

```json
{
  "body": {
    "name": "Test Customer",
    "email": "your-own-email@test.com",
    "inquiry": "I am interested in your services for my business",
    "source": "test",
    "business_name": "Your Business Name",
    "owner_name": "Your Name"
  }
}
```

Send the test email to yourself. Confirm it arrived and sounds human.

That counts for the challenge. You do not need a real lead to activate.
