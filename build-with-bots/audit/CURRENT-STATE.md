# BUILD WITH BOTS — CURRENT STATE AUDIT

Audited: 2026-07-22
Auditor: Claude Code (Technical Lead)

---

## AUDIT SCOPE

Systems inspected:
- This repo (oakleeai/xgtech-0376) — Cloudflare Workers + React app
- Supabase (via MCP) — Oaklee AI org
- Resend (via MCP) — email infrastructure
- Droplet 167.99.239.135 (biosignal-labs-1) — COULD NOT REACH (SSH blocked from this container)

Systems NOT inspected (require droplet access or Whop credentials):
- Whop products and access configuration
- Free Content app (Bot Stack)
- Paid Courses app (Bot Lab)
- Existing course structure and lessons
- Downloadable workflow files
- n8n instance and existing workflows
- Community access settings
- Existing webhook endpoints
- Existing landing pages
- Existing checkout links
- Existing onboarding automation

---

## WHAT WAS FOUND

### This Repo (XGTECH-0376)

Status: WORKING — this is XG Tech Services, not Build With Bots.

This repo is a separate product. It is a Cloudflare Workers + React SPA for XG Tech Services (tech support business). It is not the BWB codebase.

What it has:
- Auth (Better Auth + Cloudflare adapter)
- Billing (Autumn — Free / Pro / Enterprise plans, none of which match BWB pricing)
- AI chat (Runable gateway, GPT-5 and Claude models)
- D1 database (Drizzle ORM)
- Deployed to Cloudflare Workers

Do not touch this repo for BWB work. It is a different product.

### Supabase

Org: Oaklee AI (siflufkdztipqqdwqjxr)

| Project | Status | Region | Purpose |
|---|---|---|---|
| PI LEAD MACHINE | INACTIVE | us-west-2 | Unknown — likely prototype |
| ALEX HORMOZI | INACTIVE | us-east-1 | Likely Hormozi transcript corpus used by Tigre |

Both projects are INACTIVE (paused by Supabase for inactivity).

Next action: Decide which project, if either, is the right home for BWB member data. Most likely need a new project: BUILD WITH BOTS.

### Resend

Status: EMPTY. Nothing configured.

- Domains: 0
- Emails sent: 0
- Broadcasts: 0
- Contacts: 0
- Automations: 0

This means there is NO email infrastructure for BWB today. No nurture sequence exists. No domain is verified. Nothing has been sent.

Next action: Add and verify a sending domain (buildwithbots.com or similar), then build the onboarding sequence.

### Droplet (167.99.239.135 — biosignal-labs-1)

Could not connect. Port 22 is blocked from this Claude Code container (outbound TCP restricted to HTTPS only).

What is known from prior context:
- OpenClaw is installed and running
- Tigre Talk bot is active on Telegram
- n8n is likely installed (based on prior conversation)
- Whop products exist: The Bot Stack (free), The Bot Lab ($297/month), Build With Me ($2,500)
- Course structure: 24 lessons, 4 modules
- Workflows, prompt packs, SOUL.md files exist on disk

To complete the droplet audit Vince must either:
1. Run the audit commands from the DigitalOcean console and paste output here
2. Add a second SSH port (e.g., 2222) and confirm so this container can connect

---

## WHAT WORKS

Based on available evidence:
- Whop products are live (confirmed by Whop UI screenshots in earlier context)
- The Bot Stack (free) has content
- The Bot Lab ($297/month) has 24 lessons and downloadable workflows
- Community exists
- OpenClaw / Tigre is operational on the droplet

---

## WHAT IS INCOMPLETE

- Email infrastructure: zero. Nothing in Resend.
- Sending domain: not verified.
- Onboarding sequence: does not exist.
- Activation tracking: does not exist.
- Retention system: does not exist.
- New sales page: does not exist.
- VSL: does not exist.
- $27 tripwire product: does not exist on Whop.
- $97 downsell: does not exist.
- $2,997 Build With Me: pricing unclear (was $2,500 in old ladder).
- Monthly operating system: not documented anywhere.
- Month 1 Bot Build (Lead Follow-Up): not built or released.

---

## WHAT IS BROKEN

Cannot confirm without droplet access. Flagged as UNVERIFIED:
- Whether n8n is running
- Whether existing webhook endpoints are live
- Whether existing checkout links work
- Whether Whop community is properly gated to paid members only

---

## WHAT IS UNVERIFIED

- Whop product access rules (who can see what)
- Whether the free Bot Stack content is properly separated from paid Bot Lab content
- Whether existing workflows run without errors
- Whether any analytics are installed on current pages
- Sender domain for email

---

## WHAT SHOULD NOT BE TOUCHED

- The XGTECH-0376 repo — this is a separate product (XG Tech Services)
- Any live Whop checkout links until new sales page is confirmed by Vince
- Existing n8n workflows — audit before modifying
- Tigre Talk / OpenClaw configuration — separate system

---

## EXACT NEXT ACTIONS

| # | Issue | Action | Owner | Tool |
|---|---|---|---|---|
| 1 | Cannot audit droplet | Run audit commands from DO console or add port 2222 | Vince | DigitalOcean console |
| 2 | No email infrastructure | Add domain to Resend, verify DNS | Claude Code | Resend MCP |
| 3 | Supabase projects inactive | Restore or create new BWB project | Claude Code | Supabase MCP |
| 4 | No onboarding sequence | Build after domain verified | Claude Code | Resend MCP + n8n |
| 5 | $27 tripwire missing | Create Whop product after Vince approves content | Vince approval then Claude Code | Whop |
| 6 | No sales page | Written and ready in /build-with-bots/sales/ — needs Vince review | Vince | — |
| 7 | Month 1 workflow not built | Built in /build-with-bots/month-01-lead-follow-up/ — needs testing | Claude Code | n8n on droplet |
| 8 | No tracking plan installed | Spec written — needs Vince approval before installing | Vince | — |
