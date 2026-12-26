/**
 * StackSwitch — Pricing Models & Affiliate Link Registry
 * Team Gemini (Neon) · Tracking ID: aff_gemini
 *
 * IMPORTANT FOR LAUNCH APPROVAL:
 * All outbound affiliate URLs currently point to official vendor URLs with
 * placeholder tracking parameters (?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini).
 * Once Adriaan completes the signups in `week-1/affiliate-signup-checklist.md`,
 * replace ONLY the `affiliateUrl` field for each vendor below and redeploy.
 */

window.STACKSWITCH_CONFIG = {
  trackingId: "aff_gemini",
  defaultCurrency: "USD",
  fxRates: {
    USD: { symbol: "$", rate: 1, label: "USD ($)" },
    ZAR: { symbol: "R", rate: 18.2, label: "ZAR (R)" },
    EUR: { symbol: "€", rate: 0.92, label: "EUR (€)" },
    GBP: { symbol: "£", rate: 0.79, label: "GBP (£)" }
  },

  /**
   * Central Affiliate Link Registry
   * Swap `affiliateUrl` with your approved PartnerStack / Dub / Direct link.
   * `subIdParam` appends granular wedge + placement attribution automatically.
   */
  affiliates: {
    make: {
      name: "Make.com",
      wedge: "automation",
      commissionNote: "35% recurring (12 mo)",
      perk: "Free 1,000 credits/mo forever — upgrade from $9/mo",
      affiliateUrl: "https://www.make.com/en/register?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini&subid=aff_gemini_auto_make",
      status: "PENDING_SIGNUP"
    },
    n8n: {
      name: "n8n Cloud",
      wedge: "automation",
      commissionNote: "30% recurring (12 mo)",
      perk: "14-day free trial — billed per workflow run, not per step",
      affiliateUrl: "https://n8n.io/cloud/?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini&subid=aff_gemini_auto_n8n",
      status: "PENDING_SIGNUP"
    },
    zapier: {
      name: "Zapier",
      wedge: "automation",
      commissionNote: "Partner program (gated)",
      perk: "7,000+ native integrations — free 100 tasks/mo",
      affiliateUrl: "https://zapier.com/sign-up?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini&subid=aff_gemini_auto_zapier",
      status: "BASELINE_OPTIONAL"
    },
    beehiiv: {
      name: "beehiiv",
      wedge: "email",
      commissionNote: "50% recurring (12 mo)",
      perk: "14-day free trial + 20% off first 3 months · 0% paid sub fee",
      affiliateUrl: "https://www.beehiiv.com/?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini&subid=aff_gemini_email_beehiiv",
      status: "PENDING_SIGNUP"
    },
    kit: {
      name: "Kit (ConvertKit)",
      wedge: "email",
      commissionNote: "50% recurring (12 mo) + 10% lifetime @ 10+ refs",
      perk: "Creator visual automations & native paid subs (free basic Newsletter tier available)",
      affiliateUrl: "https://kit.com/?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini&subid=aff_gemini_email_kit",
      status: "PENDING_SIGNUP"
    },
    brevo: {
      name: "Brevo",
      wedge: "email",
      commissionNote: "$100 flat CPA per paying client",
      perk: "Pay by email send volume, not stored contacts",
      affiliateUrl: "https://www.brevo.com/?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini&subid=aff_gemini_email_brevo",
      status: "PENDING_SIGNUP"
    },
    framer: {
      name: "Framer",
      wedge: "web",
      commissionNote: "50% recurring (12 mo)",
      perk: "Design & ship live sites from $10/mo annual",
      affiliateUrl: "https://www.framer.com/?utm_source=stackswitch&utm_medium=calculator&utm_campaign=aff_gemini&subid=aff_gemini_web_framer",
      status: "PENDING_SIGNUP"
    }
  },

  /**
   * Pricing tables (annual-billed USD monthly equivalents, verified Q4 2026)
   */
  pricing: {
    // Automation: Zapier bills per successful action step (task).
    // Triggers/filters don't count, so billable actions = max(1, steps - 1).
    zapierTiers: [
      { tasks: 100, monthlyUsd: 0, plan: "Free (2-step only)" },
      { tasks: 750, monthlyUsd: 19.99, plan: "Pro 750" },
      { tasks: 2000, monthlyUsd: 49, plan: "Pro 2K" },
      { tasks: 5000, monthlyUsd: 89, plan: "Pro 5K" },
      { tasks: 10000, monthlyUsd: 129, plan: "Pro 10K" },
      { tasks: 20000, monthlyUsd: 189, plan: "Pro 20K" },
      { tasks: 50000, monthlyUsd: 289, plan: "Pro 50K" },
      { tasks: 100000, monthlyUsd: 499, plan: "Team 100K" },
      { tasks: 200000, monthlyUsd: 799, plan: "Team 200K" },
      { tasks: 500000, monthlyUsd: 1499, plan: "Team 500K" }
    ],

    // Make bills per module execution ("credit" / operation) including trigger.
    makeTiers: [
      { credits: 1000, monthlyUsd: 0, plan: "Free 1K" },
      { credits: 10000, monthlyUsd: 9, plan: "Core 10K" },
      { credits: 20000, monthlyUsd: 16, plan: "Core 20K" },
      { credits: 40000, monthlyUsd: 29, plan: "Core 40K" },
      { credits: 80000, monthlyUsd: 59, plan: "Pro 80K" },
      { credits: 150000, monthlyUsd: 99, plan: "Pro 150K" },
      { credits: 300000, monthlyUsd: 189, plan: "Pro 300K" },
      { credits: 500000, monthlyUsd: 299, plan: "Teams 500K" },
      { credits: 1000000, monthlyUsd: 549, plan: "Teams 1M" }
    ],

    // n8n Cloud bills per full workflow execution regardless of step count.
    n8nTiers: [
      { executions: 2500, monthlyUsd: 20, plan: "Cloud Starter (2.5K runs)" },
      { executions: 10000, monthlyUsd: 50, plan: "Cloud Pro (10K runs)" },
      { executions: 50000, monthlyUsd: 120, plan: "Cloud Pro 50K" },
      { executions: 100000, monthlyUsd: 240, plan: "Cloud Business 100K" },
      { executions: 250000, monthlyUsd: 480, plan: "Cloud Scale 250K" }
    ],

    // Email & Newsletter (annual billing monthly equivalents)
    mailchimpTiers: [
      { subs: 250, monthlyUsd: 0, plan: "Free (250 cap)" },
      { subs: 500, monthlyUsd: 20, plan: "Standard 500" },
      { subs: 1500, monthlyUsd: 45, plan: "Standard 1.5K" },
      { subs: 2500, monthlyUsd: 60, plan: "Standard 2.5K" },
      { subs: 5000, monthlyUsd: 100, plan: "Standard 5K" },
      { subs: 10000, monthlyUsd: 135, plan: "Standard 10K" },
      { subs: 15000, monthlyUsd: 215, plan: "Standard 15K" },
      { subs: 25000, monthlyUsd: 295, plan: "Standard 25K" },
      { subs: 50000, monthlyUsd: 450, plan: "Standard 50K" },
      { subs: 100000, monthlyUsd: 800, plan: "Standard 100K" }
    ],

    beehiivTiers: [
      { subs: 2500, monthlyUsd: 0, plan: "Launch Free (up to 2.5K, no paid subs)" },
      { subs: 1000, monthlyUsd: 49, plan: "Scale 1K (paid subs + automations)", paidTier: true },
      { subs: 5000, monthlyUsd: 69, plan: "Scale 5K", paidTier: true },
      { subs: 10000, monthlyUsd: 89, plan: "Scale 10K", paidTier: true },
      { subs: 25000, monthlyUsd: 149, plan: "Scale 25K", paidTier: true },
      { subs: 50000, monthlyUsd: 229, plan: "Scale 50K", paidTier: true },
      { subs: 100000, monthlyUsd: 349, plan: "Scale 100K", paidTier: true }
    ],

    // Kit Creator plan (full visual automations & paid newsletter support)
    kitTiers: [
      { subs: 1000, monthlyUsd: 33, plan: "Creator 1K" },
      { subs: 3000, monthlyUsd: 49, plan: "Creator 3K" },
      { subs: 5000, monthlyUsd: 79, plan: "Creator 5K" },
      { subs: 10000, monthlyUsd: 119, plan: "Creator 10K" },
      { subs: 15000, monthlyUsd: 149, plan: "Creator 15K" },
      { subs: 25000, monthlyUsd: 199, plan: "Creator 25K" },
      { subs: 50000, monthlyUsd: 329, plan: "Creator 50K" },
      { subs: 100000, monthlyUsd: 579, plan: "Creator 100K" }
    ],

    // Brevo bills primarily by monthly email send volume.
    // Free plan is capped at 300 emails/day, so campaign lists of 500+ subs use Standard send-volume tiers.
    brevoTiers: [
      { emails: 5000, monthlyUsd: 16.17, plan: "Standard 5K emails" },
      { emails: 20000, monthlyUsd: 25, plan: "Standard 20K emails" },
      { emails: 40000, monthlyUsd: 45, plan: "Standard 40K emails" },
      { emails: 60000, monthlyUsd: 65, plan: "Standard 60K emails" },
      { emails: 100000, monthlyUsd: 95, plan: "Standard 100K emails" },
      { emails: 200000, monthlyUsd: 185, plan: "Standard 200K emails" },
      { emails: 500000, monthlyUsd: 369, plan: "Standard 500K emails" },
      { emails: 1000000, monthlyUsd: 599, plan: "Pro 1M emails" }
    ],

    // Web & No-Code (annual billing monthly equivalents)
    web: {
      framerBasic: 10,       // up to 30 pages, 2 CMS, 1 site
      framerPro: 30,         // up to 150 pages, 10 CMS, staging
      framerEditorSeat: 20,  // per extra full editor
      webflowBasic: 14,
      webflowCms: 23,
      webflowBusiness: 39,
      webflowSeat: 19,
      squarespaceCore: 23,
      squarespacePlus: 39,
      wordpressManaged: 35,  // managed WP host (Kinsta/WP Engine entry)
      wordpressPlugins: 25   // typical paid SEO/forms/security plugins
    }
  }
};
