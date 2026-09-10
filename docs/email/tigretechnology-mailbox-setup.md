# tigretechnology.com — vince@ mailbox, forwarding, and Send-As runbook

Status date: 2026-09-10
Goal: a real `vince@tigretechnology.com` mailbox on Google Workspace that forwards
everything to `oakleeaiautomation@gmail.com`, and lets that Gmail inbox send AS
`Vince Ceniceros <vince@tigretechnology.com>` with SPF/DKIM/DMARC passing.

Nothing in this document has been applied yet. Steps marked **APPROVAL** stop
for Vince. Steps marked **MANUAL** need a browser login that automation cannot do.

---

## 0. Verified current state (live DNS, 2026-09-10)

Queried against Google Public DNS (8.8.8.8).

| Name | Type | Value | Meaning |
|---|---|---|---|
| tigretechnology.com | NS | ns65 / ns66.domaincontrol.com | Zone is hosted at **GoDaddy**. Confirmed. |
| tigretechnology.com | A | 185.158.133.1 | Website (Lovable hosting). Do not touch. |
| www.tigretechnology.com | A | 185.158.133.1 | Website. Do not touch. |
| tigretechnology.com | MX | **none** | No inbox exists. This is the gap. |
| tigretechnology.com | TXT | **none** | No SPF at root. No `google-site-verification` TXT either. |
| _dmarc.tigretechnology.com | TXT | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` | Existing DMARC. **Keep as is.** |
| notify.tigretechnology.com | NS | ns3 / ns4.lovable.cloud | Subdomain is **delegated to Lovable**. GoDaddy only holds the NS record. |
| notify.tigretechnology.com | MX | mxa/mxb.eu.mailgun.org | Lovable transactional mail runs on Mailgun EU. Lives in Lovable's zone, not GoDaddy's. |
| notify.tigretechnology.com | TXT | `v=spf1 include:mailgun.org ~all` | Lovable's SPF. Lives in Lovable's zone. |
| _dmarc.notify.tigretechnology.com | TXT | `v=DMARC1; p=none; ... rua=mailto:dmarcreports@lovable.dev` | Lovable's DMARC. Lives in Lovable's zone. |
| google._domainkey.tigretechnology.com | TXT | **none** | No Google DKIM yet. |
| _domainconnect.tigretechnology.com | CNAME | _domainconnect.gd.domaincontrol.com | GoDaddy Domain Connect. Leave. |

Why this matters:

- **Nothing we add at the root can break notify.tigretechnology.com.** That subdomain
  is a separate zone on Lovable's nameservers. The only GoDaddy record involved is
  the `notify` NS record, and we never touch it.
- Lovable mail that shows `From: vince@tigretechnology.com` but is sent through
  Mailgun with a `notify.tigretechnology.com` envelope/DKIM domain **already passes
  the root DMARC** because `adkim=r; aspf=r` (relaxed alignment accepts subdomains).
  Adding a Google SPF at the root does not change that. Do not add `include:mailgun.org`
  to the root SPF; it is not needed and just burns a DNS lookup.
- The root DMARC is `p=quarantine`. That means **any mail sent as vince@ that is not
  aligned gets junked.** This drives one hard rule in Task 5 (see "Send-As must use SMTP").

---

## 1. TASK 1 — Google Workspace (**APPROVAL** likely required)

### Is the domain already on Google Workspace?

Automation could not reach Google Admin (no connector, google.com blocked from the
session). Evidence from DNS:

- No `google-site-verification=` TXT at the root.
- No Google MX records.
- No `google._domainkey` DKIM.

That is three-for-three "not connected." It is strong evidence, not proof, because a
domain can be verified through a since-deleted TXT or a CNAME. **Confirm manually:**

1. Go to https://admin.google.com and sign in with any Google account you own.
2. If you land in an Admin Console, open **Account → Domains → Manage domains**.
   If `tigretechnology.com` is listed and shows *Verified*, the domain IS connected.
   Skip to 1B.
3. If no account of yours opens an Admin Console, or the domain is not listed, the
   domain is NOT connected. Go to 1A.

### 1A. Not connected → STOP. Here is exactly what is required.

Do **not** buy anything until Vince approves.

| Item | Value |
|---|---|
| Product | Google Workspace **Business Starter** |
| Seats | **1** (vince@tigretechnology.com). Do not buy more. |
| Price | ~$7 USD/user/month on annual plan, ~$8.40 on monthly flexible. Confirm at checkout. |
| Sign-up | https://workspace.google.com/business/signup/welcome → "Yes, I have a domain I can use" → `tigretechnology.com` |
| Admin login | Pick `vince@tigretechnology.com` as the first (admin) user during signup. That creates the mailbox in the same step. |
| Domain verification | Google will hand you a TXT record `google-site-verification=<token>`. Add it in GoDaddy at host `@`. This is a **new** record and touches nothing else. |
| Trial | 14-day free trial exists. A card is still required. |

Cheaper alternative, only if Vince does not want Workspace: Google's "Send mail as"
in free Gmail plus a free forwarder (ImprovMX) also works, but DKIM alignment gets
harder and Gmail sends will show "via" or fail DMARC. Workspace is the clean path.

### 1B. Already connected → create the mailbox (**MANUAL**)

1. Admin Console → **Directory → Users → Add new user**.
2. First name `Vince`, last name `Ceniceros`, primary email `vince@tigretechnology.com`.
3. Assign a Business Starter (or existing) license. If no free seat, that is a
   purchase → **APPROVAL**.
4. Use a **real user mailbox**, not a group or alias. Send-As via SMTP (Task 5) needs
   a real login with an app password.
5. Sign in once as vince@ to accept terms. Turn on 2-Step Verification on this user
   (required to create an app password later).

---

## 2. TASK 2 — GoDaddy DNS: MX records (**APPROVAL** before saving)

GoDaddy → My Products → tigretechnology.com → **DNS → Manage Zones**.

Google's current MX (single record) is the standard for new Workspace tenants.
Google Admin's setup wizard will show one of the two sets below. Use whichever
the wizard shows; both are valid.

### Records to ADD (nothing is changed or deleted)

**Preferred (current Google standard):**

| Type | Host | Value | Priority | TTL |
|---|---|---|---|---|
| MX | `@` | `smtp.google.com.` | 1 | 1 hour |

**Legacy set (only if the Admin wizard shows these instead):**

| Type | Host | Value | Priority | TTL |
|---|---|---|---|---|
| MX | `@` | `aspmx.l.google.com.` | 1 | 1 hour |
| MX | `@` | `alt1.aspmx.l.google.com.` | 5 | 1 hour |
| MX | `@` | `alt2.aspmx.l.google.com.` | 5 | 1 hour |
| MX | `@` | `alt3.aspmx.l.google.com.` | 10 | 1 hour |
| MX | `@` | `alt4.aspmx.l.google.com.` | 10 | 1 hour |

### Records that will NOT change

- `@ A 185.158.133.1`, `www A 185.158.133.1` (website)
- `notify NS ns3.lovable.cloud / ns4.lovable.cloud` (Lovable mail)
- `_dmarc TXT` (existing DMARC)
- `_domainconnect CNAME`
- any other record present in the zone. Screenshot the zone before editing.

GoDaddy has a "Set up email with Google Workspace" one-click; it is fine to use,
but check it only adds MX and does not remove anything.

Verify after save (propagation ≤ 1 hour at these TTLs):

```
nslookup -type=MX tigretechnology.com 8.8.8.8
```

---

## 3. TASK 3 — Email authentication (**APPROVAL** before saving)

### SPF — ADD one TXT at root

There is no SPF at the root today, so this is a clean add. There must be exactly
one `v=spf1` record at `@`.

| Type | Host | Value | TTL |
|---|---|---|---|
| TXT | `@` | `v=spf1 include:_spf.google.com ~all` | 1 hour |

Do not add `include:mailgun.org` here. Lovable/Mailgun sends from the `notify`
subdomain, which has its own SPF in its own zone. Relaxed DMARC alignment already
covers it.

If Vince later confirms some tool sends with a root-domain envelope (not `notify.`),
extend the same record; never create a second SPF TXT.

### DKIM — copy the exact value from Google Admin, then ADD one TXT

1. Admin Console → **Apps → Google Workspace → Gmail → Authenticate email**.
2. Select `tigretechnology.com` → **Generate new record**. Use 2048-bit, selector
   `google`.
3. Google shows the exact TXT. Add it in GoDaddy:

| Type | Host | Value | TTL |
|---|---|---|---|
| TXT | `google._domainkey` | `v=DKIM1; k=rsa; p=<paste exactly from Admin>` | 1 hour |

4. Wait up to 48 h (usually minutes), go back to the same page, click
   **Start authentication**. Status must read *Authenticating email*.

Do not type the `p=` value by hand. Copy-paste it. GoDaddy accepts long TXT values;
if it splits the string that is fine.

### DMARC — no change

Keep `_dmarc TXT v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;`
exactly as it is. Once Google DKIM is on and Send-As uses SMTP (Task 5), Gmail
sends are aligned on both SPF and DKIM and pass under quarantine.

Optional later: add `rua=mailto:vince@tigretechnology.com` as a second rua address
to actually see reports. Not required, so not in scope now.

---

## 4. TASK 4 — Forwarding vince@ → oakleeaiautomation@gmail.com (**MANUAL**)

Do this only after `nslookup -type=MX` shows Google MX and a test mail lands in
the vince@ inbox.

Option A (user-level, keeps a copy, simplest):

1. Sign in to Gmail as `vince@tigretechnology.com`.
2. Settings (gear) → **See all settings → Forwarding and POP/IMAP**.
3. **Add a forwarding address** → `oakleeaiautomation@gmail.com` → Next → Proceed.
4. Google emails a confirmation code to oakleeaiautomation@gmail.com. Open that
   inbox, click the confirmation link (or paste the code back into vince@'s
   settings).
5. Back in vince@ settings, select **Forward a copy of incoming mail to
   oakleeaiautomation@gmail.com** and **keep Gmail's copy in the Inbox**.
6. Save Changes.

Option B (admin-level, survives a user changing settings):
Admin Console → Apps → Gmail → **Routing → Default routing** → add a rule for
recipient `vince@tigretechnology.com` → "Also deliver to" `oakleeaiautomation@gmail.com`.
No verification code needed. Use B if A ever gets turned off by accident.

Prerequisite for either: the Workspace admin may need to allow forwarding to
external addresses. Admin Console → Apps → Gmail → End User Access → *Automatic
forwarding* must be ON (it is on by default).

---

## 5. TASK 5 — Send-As from oakleeaiautomation@gmail.com (**MANUAL**)

### Send-As must use SMTP. Non-negotiable.

If you add the address the default way, free Gmail sends it through gmail.com
servers. SPF domain = gmail.com, DKIM = gmail.com. Root DMARC is `p=quarantine`,
so recipients junk it. **Route through Google Workspace SMTP with vince@'s own
login** and both SPF and DKIM align with tigretechnology.com.

### Step 1 — App password on the Workspace user

1. Sign in as `vince@tigretechnology.com` → https://myaccount.google.com/security.
2. 2-Step Verification must be ON.
3. **App passwords** → name it `Oaklee Gmail Send-As` → copy the 16-character
   password. Store it in the password manager. Not in this repo.

### Step 2 — Add the Send-As address in the Oaklee inbox

1. Sign in to Gmail as `oakleeaiautomation@gmail.com`.
2. Settings → **See all settings → Accounts and Import → Send mail as → Add
   another email address**.
3. Name: `Vince Ceniceros`. Email: `vince@tigretechnology.com`.
   **Uncheck "Treat as an alias."** (Replies then route correctly and Gmail
   does not treat vince@ as the same mailbox.)
4. Next → SMTP server `smtp.gmail.com`, port `587`, username
   `vince@tigretechnology.com`, password = the app password, **TLS**.
5. Add Account. Google sends a verification email to vince@. It forwards to
   oakleeaiautomation@gmail.com (Task 4). Click the link or paste the code.

### Step 3 — Reply behaviour

Same Accounts and Import page → **When replying to a message** → select
**"Reply from the same address the message was sent to."**

Do NOT set vince@ as the default Send-As address unless Vince wants every new
email to come from it.

Result: Compose in the Oaklee inbox → From dropdown → `Vince Ceniceros
<vince@tigretechnology.com>`.

---

## 6. TASK 6 — Tests (**MANUAL**, run in order)

### Test A — inbound + forward

1. From any external mailbox (e.g. cenicerosinc@gmail.com) send to
   `vince@tigretechnology.com`, subject `TEST A inbound <date>`.
2. Expect: appears in vince@ inbox AND in oakleeaiautomation@gmail.com within a
   minute. Fail → check MX propagation first, then Task 4 forwarding status.

### Test B — Send-As with authentication

1. In oakleeaiautomation@gmail.com, compose to an external mailbox you control.
   From: `Vince Ceniceros <vince@tigretechnology.com>`. Subject `TEST B sendas <date>`.
2. In the receiving mailbox open **Show original**. Expect:

```
From: Vince Ceniceros <vince@tigretechnology.com>
SPF:   PASS with domain tigretechnology.com   (envelope from vince@tigretechnology.com)
DKIM:  PASS with domain tigretechnology.com   (d=tigretechnology.com, s=google)
DMARC: PASS
```

Any of these showing `gmail.com` or `via` means Step 2 of Task 5 was done
without SMTP. Remove and re-add the address with SMTP.

Also confirm there is **no** `Reply-To:` header pointing at gmail.com.

### Test C — reply loop

1. In the receiving mailbox, hit Reply to the Test B message.
2. Expect: the reply is addressed to vince@tigretechnology.com, lands in vince@,
   and forwards into oakleeaiautomation@gmail.com.

---

## 7. Approval gates, in order

1. **Purchase**: Google Workspace Business Starter × 1 seat, if Task 1 shows the
   domain is not connected.
2. **DNS write #1**: `google-site-verification` TXT at `@` (only if new tenant).
3. **DNS write #2**: MX at `@` (Task 2 table).
4. **DNS write #3**: SPF TXT at `@` (Task 3).
5. **DNS write #4**: `google._domainkey` TXT with the value copied from Admin.

Every write is an ADD. Zero records are modified or deleted. `notify` and
`_dmarc` are untouched.

---

## 8. Final report template

| Item | Status |
|---|---|
| Google Workspace already active | Unknown from DNS. All three indicators say no. Confirm at admin.google.com. |
| Mailbox created | Pending Task 1 |
| MX records added | Pending approval (Task 2) |
| SPF | Missing at root today. Record ready (Task 3). |
| DKIM | Missing. Value must be generated in Admin (Task 3). |
| DMARC | Present, `p=quarantine`, keep. |
| Forwarding | Pending Task 4 |
| Send-As | Pending Task 5. Must use SMTP. |
| Tests A/B/C | Pending Task 6 |
