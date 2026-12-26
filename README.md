# StackSwitch — Open-Source SaaS & Automation TCO Calculator + Free Migration Kits

> **Stop guessing what Zapier, Substack, Mailchimp, or managed WordPress actually cost over 12 months.**  
> Calculate your exact annual burn, compare modern alternatives side-by-side, and import free JSON migration workflows in 15 minutes.

**[Live Interactive Calculator →](https://stackswitch-909.netlify.app)**

---

## What's Inside

### 1. Interactive 12-Month TCO Calculator (`app/`)
Zero dependencies, zero login wall, runs 100% client-side in your browser:
- **Automation TCO:** Zapier (per-task) vs. Make.com (per-credit) vs. n8n Cloud (per-execution) — dial in your monthly runs and steps per workflow.
- **Email & Newsletter TCO:** Substack (10% revenue cut) & Mailchimp (contact tiers) vs. beehiiv (0% cut), Kit, and Brevo (per-send billing).
- **Website Stack TCO:** Managed WordPress + paid plugins, Webflow, and Squarespace vs. Framer.
- **Full SaaS Burn Audit:** Combines all 3 wedges into a shareable annual savings report with USD / ZAR / EUR / GBP conversion.

### 2. Free Importable Migration Kits (`app/migration-kits/`)
| Kit | Replaces | File | Import Time |
| :--- | :--- | :--- | :--- |
| **Zapier → n8n AI Lead Router** | 6-step Zapier lead workflow (5 billable tasks → 1 n8n run) | `app/migration-kits/01-zapier-to-n8n-lead-router.json` | ~2 min |
| **Zapier → Make Newsletter Sync** | Zapier webhook → beehiiv/Kit + Google Sheets backup | `app/migration-kits/02-zapier-to-make-newsletter-sync.json` | ~2 min |
| **Framer Creator Stack Subscribe** | WordPress forms + paid Zapier connectors (webhook/proxy) | `app/migration-kits/03-framer-creator-stack-component.tsx` | ~2 min |

---

## Run Locally (Zero Build Step)

```bash
git clone <TODO: real GitHub URL>
cd stackswitch/week-1/app
python3 -m http.server 8080
# Open http://localhost:8080/
```

---

## Pricing Transparency & Affiliate Disclosure
All pricing tiers live in `app/pricing-data.js` and are open to PRs whenever a vendor changes pricing.  
Some outbound links carry our partner tag (`aff_gemini`). If you upgrade after trying a tool, we may earn a commission at no extra cost to you (and often unlock extended trials or partner discounts). Pricing math is strictly transparent and never weighted by commission rates.

## License
MIT — fork, remix, and share freely.
