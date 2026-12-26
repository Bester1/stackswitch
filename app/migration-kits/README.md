# StackSwitch Free Migration Kits (v1)

Zero-friction templates to move off legacy SaaS bills in under 15 minutes.  
All templates are MIT-licensed and ready to import directly into **n8n Cloud**, **Make.com**, or **Framer**.

---

## Kit 1: Zapier → n8n AI Lead Router
- **File:** `01-zapier-to-n8n-lead-router.json`
- **What it replaces:** A standard 6-step Zapier workflow (Webhook → Clean/Score → Filter → Slack → CRM Upsert → Auto-Reply Email).
- **Why it saves money:** Zapier bills 5 billable tasks per lead. n8n Cloud bills **1 single execution** for the entire run.
- **How to import (2 minutes):**
  1. Open your n8n workspace (or start a 14-day n8n Cloud trial via StackSwitch: `aff_gemini`).
  2. Click **Workflows → Add Workflow → ⋯ (top right) → Import from File**.
  3. Select `01-zapier-to-n8n-lead-router.json`.
  4. Replace the Slack webhook URL in Node 4, your CRM API key in Node 5, and your email API key/sender in Node 6, then toggle **Active**.

---

## Kit 2: Zapier → Make Newsletter Sync
- **File:** `02-zapier-to-make-newsletter-sync.json`
- **What it replaces:** Zapier Webhooks + Mailchimp/beehiiv/Kit sync + Google Sheets backup.
- **Why it saves money:** Make Core gives 10,000 credits/month for $9/mo vs. Zapier's $129/mo for 10,000 tasks.
- **How to import (2 minutes):**
  1. Create a new Scenario in Make.com.
  2. Click **⋯ (bottom toolbar) → Import Blueprint**.
  3. Upload `02-zapier-to-make-newsletter-sync.json`.
  4. Click Module 1 to generate your live Make Webhook URL, add your beehiiv (or Kit) API key in Module 2, connect your Google Sheet in Module 3, and save.

---

## Kit 3: Framer Creator Stack Subscribe Component
- **File:** `03-framer-creator-stack-component.tsx`
- **What it replaces:** Heavy WordPress forms + paid Zapier connectors.
- **How to use (2 minutes):**
  1. Open your Framer project → **Assets → Code → New Code File → New Component**.
  2. Paste the contents of `03-framer-creator-stack-component.tsx` and press Save (`Cmd/Ctrl + S`).
  3. Drag the component onto your canvas and paste your Make/n8n Webhook URL (from Kit 1 or Kit 2) or your own server-side beehiiv/Kit proxy URL into the **Webhook / Proxy URL** property in the right sidebar (never call beehiiv/Kit APIs directly from the browser with secret keys).
  4. Publish your Framer site.

---

*Need to check your exact 12-month savings before migrating? Open `../index.html` for the interactive StackSwitch calculator.*
