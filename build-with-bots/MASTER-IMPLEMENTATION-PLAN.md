# BUILD WITH BOTS — MASTER IMPLEMENTATION PLAN

Version: 1.0
Last updated: 2026-07-22

---

## PHASE 1 — FIX ANYTHING BLOCKING THE FREE-TO-PAID FUNNEL

Goal: Remove every obstacle between a person finding Build With Bots and paying $297.

| Task | Owner | Tool | Dependency | Effort | Risk | Approval Needed | Status | Definition of Done |
|---|---|---|---|---|---|---|---|---|
| Audit droplet — run inventory commands | Vince | DO Console | None | 15 min | LOW | No | BLOCKED (need DO console access) | Output of: docker ps, n8n status, ls /root/.openclaw/workspace |
| Audit Whop products and access rules | Vince | Whop dashboard | None | 30 min | LOW | No | BLOCKED | Confirm free vs paid content is properly gated |
| Verify existing n8n workflows still run | Vince | Droplet | Droplet access | 30 min | MEDIUM | No | BLOCKED | Each listed workflow tested with real data |
| Add and verify Resend sending domain | Claude Code | Resend MCP | Vince provides domain | 20 min | LOW | Vince: confirm domain | NOT STARTED | Domain shows Verified in Resend |
| Restore or create BWB Supabase project | Claude Code | Supabase MCP | Vince approval | 15 min | LOW | Vince: confirm project name | NOT STARTED | Project active, leads table created |
| Verify existing checkout links work | Vince | Browser | None | 10 min | LOW | No | BLOCKED | Test purchase completes |
| Confirm pricing on Whop matches ladder | Vince | Whop dashboard | None | 10 min | LOW | No | BLOCKED | Free / $297 confirmed correct |

---

## PHASE 2 — INSTALL PAID ONBOARDING AND ACTIVATION

Goal: Every new $297 member activates a workflow within 7 days.

| Task | Owner | Tool | Dependency | Effort | Risk | Approval Needed | Status | Definition of Done |
|---|---|---|---|---|---|---|---|---|
| Upload Month 1 folder to Bot Lab lesson | Vince | Whop | Phase 1 complete | 20 min | LOW | No | NOT STARTED | All 13 files accessible to paid members |
| Build onboarding email sequence in Resend | Claude Code | Resend MCP | Resend domain verified | 45 min | LOW | Vince: review copy | NOT STARTED | 6-email sequence live, triggers on join |
| Build n8n webhook to Supabase on new member | Claude Code | n8n + Supabase | Supabase project live | 60 min | MEDIUM | No | NOT STARTED | New Whop member → Supabase record created |
| Create activation confirmation form | Claude Code | Tally or Typeform | None | 20 min | LOW | No | NOT STARTED | Form submits → n8n logs activation to Supabase |
| Build Telegram notification for new members | Claude Code | n8n + Telegram | Droplet access or n8n cloud | 30 min | LOW | No | NOT STARTED | Vince gets Telegram ping on new paid member |
| Create community welcome automation | Claude Code | Whop webhook + n8n | n8n webhook working | 30 min | LOW | No | NOT STARTED | Welcome post fires on new member join |
| Write Quick Start course lesson in Whop | Vince | Whop | None | 45 min | LOW | No | NOT STARTED | Day 0-7 path visible to paid members |

---

## PHASE 3 — LAUNCH NEW SALES PAGE AND VSL

Goal: Replace or supplement current Bot Lab page with the new positioning.

| Task | Owner | Tool | Dependency | Effort | Risk | Approval Needed | Status | Definition of Done |
|---|---|---|---|---|---|---|---|---|
| Vince reviews BOT-LAB-SALES-PAGE.md | Vince | — | — | 30 min | LOW | YES — Vince approves | NOT STARTED | Vince approves all sections or marks edits |
| Vince reviews Install Guarantee with legal | Vince | — | — | — | MEDIUM | YES — legal/policy review | NOT STARTED | Guarantee language approved |
| Record VSL using BOT-LAB-VSL.md script | Vince | Zoom/OBS | Sales page approved | 2-3 hours | MEDIUM | No | NOT STARTED | 12-18 min recording complete |
| Upload VSL to Wistia and embed on page | Vince/Claude | Wistia | VSL recorded | 30 min | LOW | No | NOT STARTED | VSL embedded, play/completion tracking active |
| Publish new sales page | Vince/Claude | Whop or landing page tool | All copy approved | 2 hours | MEDIUM | YES — Vince | NOT STARTED | Page live at confirmed URL |
| Install page analytics | Claude Code | Plausible or Cloudflare | Vince approval | 30 min | LOW | YES — Vince | NOT STARTED | Pageview tracking confirmed |

---

## PHASE 4 — DELIVER MONTH 1

Goal: First monthly bot build lands for members on schedule.

| Task | Owner | Tool | Dependency | Effort | Risk | Approval Needed | Status | Definition of Done |
|---|---|---|---|---|---|---|---|---|
| Test lead-follow-up-bot.json in n8n | Claude Code / Vince | n8n on droplet | Droplet access | 60 min | MEDIUM | No | NOT STARTED | Full workflow runs end-to-end with test data |
| Upload Month 1 folder to Whop lesson | Vince | Whop | Workflow tested | 20 min | LOW | No | NOT STARTED | All 13 files visible to paid members |
| Schedule release email (EMAIL 1) | Claude Code / Vince | Resend | Resend domain live | 15 min | LOW | Vince: confirm date | NOT STARTED | Email scheduled for Monday 8am |
| Post release community post | Vince | Whop community | Lesson uploaded | 5 min | LOW | No | NOT STARTED | Post live Monday 8am |
| Run Build Night | Vince | Zoom | Week 2 | 75 min | LOW | No | NOT STARTED | Recording uploaded within 24 hours |
| Open Implementation Challenge | Vince | Whop community | Post Build Night | 5 min | LOW | No | NOT STARTED | Challenge thread open |
| Run Bot Clinic | Vince | Zoom | Week 4 | 45 min | LOW | No | NOT STARTED | Issues resolved, recording uploaded |

---

## PHASE 5 — ADD $27 TRIPWIRE AND $97 DOWNSELL

Goal: Create entry-point products that feed the $297 funnel.

| Task | Owner | Tool | Dependency | Effort | Risk | Approval Needed | Status | Definition of Done |
|---|---|---|---|---|---|---|---|---|
| Vince approves 3-Bot Starter Vault package | Vince | — | 27-STARTER-VAULT.md reviewed | 30 min review | LOW | YES — Vince | NOT STARTED | Package contents confirmed |
| Create $27 Whop product | Vince/Claude | Whop | Package approved | 30 min | LOW | YES — Vince | NOT STARTED | Product live, purchase works |
| Create BOT27 coupon in Whop | Claude Code | Whop | Product live | 15 min | LOW | No | NOT STARTED | Coupon works, $27 off first month of Bot Lab |
| Write $97 downsell product (future) | Claude Code | — | Vince decision on what it is | TBD | LOW | YES — Vince: define product | NOT STARTED | Product spec approved |
| Build $27 → $297 upgrade automation | Claude Code | n8n + Resend | $27 product live | 60 min | MEDIUM | No | NOT STARTED | $27 buyer receives upgrade sequence |

---

## PHASE 6 — LAUNCH LIVE WORKSHOP

Goal: Run first acquisition workshop to generate $297 memberships.

| Task | Owner | Tool | Dependency | Effort | Risk | Approval Needed | Status | Definition of Done |
|---|---|---|---|---|---|---|---|---|
| Vince reviews LIVE-WORKSHOP.md | Vince | — | — | 30 min | LOW | YES — Vince | NOT STARTED | Script approved and adjusted |
| Set workshop date and registration link | Vince | Zoom + registration tool | — | 15 min | LOW | No | NOT STARTED | Registration link live |
| Promote workshop to free Bot Stack members | Vince/Claude | Whop + Resend + Telegram | Sales page live | 30 min | LOW | No | NOT STARTED | Promo sent to free tier |
| Run workshop | Vince | Zoom | Phase 3 complete | 60 min | MEDIUM | No | NOT STARTED | Recording done, replay sent within 2 hours |
| Send post-workshop conversion email | Claude Code | Resend | Workshop done | 15 min | LOW | No | NOT STARTED | Email with replay + join link sent within 30 min |

---

## PHASE 7 — MEASURE RETENTION AND IMPROVE

Goal: Use data to reduce churn and increase activation rate.

| Task | Owner | Tool | Dependency | Effort | Risk | Approval Needed | Status | Definition of Done |
|---|---|---|---|---|---|---|---|---|
| Build monthly retention report in n8n | Claude Code | n8n + Supabase + Telegram | Supabase member tracking live | 90 min | MEDIUM | No | NOT STARTED | Monthly Telegram report fires last day of month |
| Set up cancellation reason form | Claude Code | Tally + n8n | Supabase live | 45 min | LOW | No | NOT STARTED | Form shown on cancel, responses logged |
| Build Day 30 and Day 90 survey automation | Claude Code | Resend + n8n | Onboarding email working | 60 min | LOW | No | NOT STARTED | Surveys sent automatically at 30 and 90 days |
| Monthly retention review (recurring) | Vince | — | Phase 2 complete | 30 min/month | LOW | No | NOT STARTED | Runs last day of every month |
| Analyze Month 1 cohort at 30 days | Vince | Supabase | Month 1 delivered | 30 min | LOW | No | NOT STARTED | Activation rate, churn, top issues documented |

---

## WHAT REQUIRES VINCE'S APPROVAL BEFORE PROCEEDING

1. Confirm domain for Resend (buildwithbots.com or other)
2. Approve Install Guarantee language (legal review)
3. Review and approve BOT-LAB-SALES-PAGE.md copy
4. Confirm future pricing ($397/month, $2,970/year) before publishing
5. Approve 3-Bot Starter Vault package contents
6. Define $97 downsell product
7. Confirm Month 1 release date
8. Approve analytics installation (Plausible or Cloudflare)
9. Provide DO console access to complete droplet audit

---

## NEXT 5 ACTIONS (RIGHT NOW)

1. Vince: Open the DigitalOcean console for biosignal-labs-1 and run the audit commands. Paste output here.
2. Vince: Confirm the sending domain for Resend (what email address members will receive mail from).
3. Vince: Review BOT-LAB-SALES-PAGE.md and mark any edits.
4. Vince: Confirm Month 1 release date so release emails can be scheduled.
5. Claude Code: As soon as domain is confirmed — add it to Resend and begin email sequence build.

---

## ALL CREATED ASSETS

| Asset | Path | Status |
|---|---|---|
| Audit | /build-with-bots/audit/CURRENT-STATE.md | COMPLETE |
| Monthly Operating System | /build-with-bots/membership/MONTHLY-OPERATING-SYSTEM.md | COMPLETE |
| Monthly Build Template | /build-with-bots/monthly-build-template/ (13 files) | COMPLETE |
| 7-Day Quick Start | /build-with-bots/onboarding/7-DAY-QUICK-START.md | COMPLETE |
| First 6 Months Roadmap | /build-with-bots/roadmap/FIRST-6-MONTHS.md | COMPLETE |
| Month 1 Lead Follow-Up Bot | /build-with-bots/month-01-lead-follow-up/ (13 files) | COMPLETE — needs testing on n8n |
| Sales Page Copy | /build-with-bots/sales/BOT-LAB-SALES-PAGE.md | COMPLETE — needs Vince review |
| VSL Script | /build-with-bots/sales/BOT-LAB-VSL.md | COMPLETE — needs recording |
| Live Workshop Script | /build-with-bots/sales/LIVE-WORKSHOP.md | COMPLETE — needs Vince review |
| $27 Starter Vault Plan | /build-with-bots/offers/27-STARTER-VAULT.md | COMPLETE — needs Vince approval |
| Retention System | /build-with-bots/retention/RETENTION-SYSTEM.md | COMPLETE |
| Tracking Plan | /build-with-bots/analytics/TRACKING-PLAN.md | COMPLETE — needs approval before install |
| Master Implementation Plan | /build-with-bots/MASTER-IMPLEMENTATION-PLAN.md | COMPLETE — you are reading it |
