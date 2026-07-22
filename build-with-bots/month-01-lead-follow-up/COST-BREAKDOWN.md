# COST BREAKDOWN — LEAD FOLLOW-UP BOT

Build With Bots — Month 1

These are real estimates based on actual API pricing as of mid-2026. Prices may change.

---

## COST PER LEAD

Claude API (claude-sonnet-4-6):
- Input: ~300 tokens per prompt
- Output: ~150 tokens per response
- Cost per message: approximately $0.003-0.006
- Per lead (first message + up to 3 follow-ups): approximately $0.01-0.02

Email send (Resend):
- Free tier: 3,000 emails/month (100/day)
- Above free tier: $0.0001 per email
- Per lead (4 emails max): essentially $0

Supabase:
- Free tier: 500MB database, 50,000 monthly active users
- This workflow generates minimal data — free tier covers most users

Total per lead: approximately $0.01-0.02

---

## MONTHLY ESTIMATES

| Lead Volume | Claude Cost | Email Cost | Total |
|---|---|---|---|
| 50 leads/month | ~$0.75 | $0 (free tier) | ~$0.75 |
| 100 leads/month | ~$1.50 | $0 (free tier) | ~$1.50 |
| 500 leads/month | ~$7.50 | ~$0.20 | ~$7.70 |
| 1,000 leads/month | ~$15 | ~$0.40 | ~$15.40 |
| 5,000 leads/month | ~$75 | ~$2 | ~$77 |

n8n costs (separate from per-lead costs):
- Self-hosted on existing server: $0
- n8n Cloud Starter: $20/month (1,000 executions/month — covers ~250 leads at 4 executions per lead)
- n8n Cloud Pro: $50/month (10,000 executions/month — covers ~2,500 leads)

Telegram: $0

---

## WHAT CHANGES THE COST

Higher cost scenarios:
- Longer inquiry text = more input tokens = higher Claude cost
- Longer responses = more output tokens
- More follow-up steps beyond Day 1/3/7

Lower cost scenarios:
- Short inquiries and responses
- High reply rate (sequence stops early, fewer follow-ups sent)

---

## COST VS VALUE

If one followed-up lead books a $500 job, the entire month of API costs pays for itself.

The question is not whether this is affordable. The question is whether your current manual follow-up process is costing you more in missed leads than this costs in API fees.

At $1-15/month for 50-500 leads, the answer is almost always yes.
