/**
 * StackSwitch — Interactive TCO & Migration Calculator Engine
 * Team Gemini (Neon) · Tracking ID: aff_gemini
 */
(function () {
  const cfg = window.STACKSWITCH_CONFIG;
  const state = {
    currency: cfg.defaultCurrency,
    auto: { runs: 2500, steps: 6, current: "zapier" },
    email: { subs: 10000, sends: 6, paidRev: 2000, current: "substack" },
    web: { sites: 2, tier: "pro", editors: 0, current: "wordpress" }
  };

  function fmt(usdAmount, showDecimals = false) {
    const fx = cfg.fxRates[state.currency];
    const converted = usdAmount * fx.rate;
    const formatted = converted.toLocaleString("en-US", {
      minimumFractionDigits: showDecimals ? 2 : 0,
      maximumFractionDigits: showDecimals ? 2 : 0
    });
    return `${fx.symbol}${formatted}`;
  }

  function findTier(tiers, key, needed) {
    for (const t of tiers) {
      if (needed <= t[key]) return t;
    }
    const last = tiers[tiers.length - 1];
    const scale = needed / last[key];
    return {
      ...last,
      monthlyUsd: Math.round(last.monthlyUsd * scale),
      plan: `${last.plan} (est. overage)`
    };
  }

  function calcAutomation() {
    const { runs, steps, current } = state.auto;
    // Zapier: trigger + filters don't count as tasks; billable actions = max(1, steps - 1)
    const zapierTasks = runs * Math.max(1, steps - 1);
    const zapTier = steps <= 2 && zapierTasks <= 100
      ? cfg.pricing.zapierTiers[0]
      : findTier(cfg.pricing.zapierTiers.slice(1), "tasks", zapierTasks);

    // Make: every module execution counts as 1 credit
    const makeCredits = runs * steps;
    const makeTier = findTier(cfg.pricing.makeTiers, "credits", makeCredits);

    // n8n Cloud: 1 full workflow run = 1 execution regardless of steps
    const n8nTier = findTier(cfg.pricing.n8nTiers, "executions", runs);

    const rows = [
      {
        id: "zapier",
        name: "Zapier",
        plan: zapTier.plan,
        detail: `${zapierTasks.toLocaleString()} billable tasks/mo`,
        annualUsd: zapTier.monthlyUsd * 12,
        monthlyUsd: zapTier.monthlyUsd,
        affKey: "zapier"
      },
      {
        id: "make",
        name: "Make.com",
        plan: makeTier.plan,
        detail: `${makeCredits.toLocaleString()} module credits/mo`,
        annualUsd: makeTier.monthlyUsd * 12,
        monthlyUsd: makeTier.monthlyUsd,
        affKey: "make"
      },
      {
        id: "n8n",
        name: "n8n Cloud",
        plan: n8nTier.plan,
        detail: `${runs.toLocaleString()} workflow runs/mo (${steps} steps each)`,
        annualUsd: n8nTier.monthlyUsd * 12,
        monthlyUsd: n8nTier.monthlyUsd,
        affKey: "n8n"
      }
    ];

    const currentRow = rows.find((r) => r.id === current);
    const sorted = [...rows].sort((a, b) => a.annualUsd - b.annualUsd);
    const bestRow = sorted[0];
    const savedUsd = Math.max(0, currentRow.annualUsd - bestRow.annualUsd);

    return {
      rows,
      currentRow,
      bestRow,
      savedUsd,
      summary: `Workload: ${runs.toLocaleString()} runs × ${steps} steps → Zapier bills ${zapierTasks.toLocaleString()} tasks · Make bills ${makeCredits.toLocaleString()} credits · n8n bills ${runs.toLocaleString()} executions.`
    };
  }

  function calcEmail() {
    const { subs, sends, paidRev, current } = state.email;
    const monthlyEmails = subs * sends;

    // Substack: $0 base + 10% of paid newsletter revenue
    const substackMonthly = paidRev * 0.1;

    // Mailchimp Standard
    const mcTier = findTier(cfg.pricing.mailchimpTiers, "subs", subs);

    // beehiiv: Free up to 2,500 if no paid subscriptions; otherwise Scale paid tiers (0% rev cut)
    const beehiivPool = paidRev > 0
      ? cfg.pricing.beehiivTiers.filter((t) => t.paidTier)
      : cfg.pricing.beehiivTiers;
    const bhTier = findTier(beehiivPool, "subs", subs);

    // Kit: Creator tier (0.6%–3.5% commerce fees excluded except Stripe; pure SaaS tier)
    const kitTier = findTier(cfg.pricing.kitTiers, "subs", subs);

    // Brevo: priced by monthly emails sent (no native paid-newsletter subscriptions)
    const brevoTier = findTier(cfg.pricing.brevoTiers, "emails", monthlyEmails);

    const rows = [
      {
        id: "substack",
        name: "Substack",
        plan: "10% revenue share",
        detail: paidRev > 0 ? `10% cut on ${fmt(paidRev)}/mo paid rev` : `${fmt(0)}/mo (free newsletter only)`,
        annualUsd: substackMonthly * 12,
        monthlyUsd: substackMonthly,
        supportsPaidSubs: true,
        affKey: null
      },
      {
        id: "mailchimp",
        name: "Mailchimp",
        plan: mcTier.plan,
        detail: `Contact-tier billing for ${subs.toLocaleString()} contacts`,
        annualUsd: mcTier.monthlyUsd * 12,
        monthlyUsd: mcTier.monthlyUsd,
        supportsPaidSubs: false,
        affKey: null
      },
      {
        id: "beehiiv",
        name: "beehiiv",
        plan: bhTier.plan,
        detail: "Unlimited sends · 0% paid newsletter cut",
        annualUsd: bhTier.monthlyUsd * 12,
        monthlyUsd: bhTier.monthlyUsd,
        supportsPaidSubs: true,
        affKey: "beehiiv"
      },
      {
        id: "kit",
        name: "Kit (ConvertKit)",
        plan: kitTier.plan,
        detail: "Unlimited sends · Creator visual automations",
        annualUsd: kitTier.monthlyUsd * 12,
        monthlyUsd: kitTier.monthlyUsd,
        supportsPaidSubs: true,
        affKey: "kit"
      },
      {
        id: "brevo",
        name: "Brevo",
        plan: brevoTier.plan,
        detail: `${monthlyEmails.toLocaleString()} emails/mo (pay per send, not contacts)`,
        annualUsd: brevoTier.monthlyUsd * 12,
        monthlyUsd: brevoTier.monthlyUsd,
        supportsPaidSubs: false,
        affKey: "brevo"
      }
    ].map((row) => ({
      ...row,
      ineligible: paidRev > 0 && !row.supportsPaidSubs
    }));

    const currentRow = rows.find((r) => r.id === current);
    // When paidRev > 0, only platforms with native paid-newsletter subscriptions qualify for Lowest TCO
    const eligibleRows = paidRev > 0 ? rows.filter((r) => r.supportsPaidSubs) : rows;
    const sorted = [...eligibleRows].sort((a, b) => a.annualUsd - b.annualUsd);
    const bestRow = sorted[0];
    const savedUsd = Math.max(0, currentRow.annualUsd - bestRow.annualUsd);

    return {
      rows,
      currentRow,
      bestRow,
      savedUsd,
      paidRev,
      summary: `Audience: ${subs.toLocaleString()} subscribers · ${monthlyEmails.toLocaleString()} emails/mo · ${fmt(paidRev)}/mo paid newsletter revenue${paidRev > 0 ? " (paid-sub platforms ranked first)" : ""}.`
    };
  }

  function calcWeb() {
    const { sites, tier, editors, current } = state.web;
    const p = cfg.pricing.web;

    const framerBase = tier === "basic" ? p.framerBasic : p.framerPro;
    const framerMonthly = sites * framerBase + editors * p.framerEditorSeat;

    const webflowBase = tier === "basic" ? p.webflowBasic : p.webflowCms;
    const webflowMonthly = sites * webflowBase + editors * p.webflowSeat;

    const sqBase = tier === "basic" ? p.squarespaceCore : p.squarespacePlus;
    const sqMonthly = sites * sqBase;

    const wpMonthly = sites * (p.wordpressManaged + (tier === "pro" ? p.wordpressPlugins : 10));

    const rows = [
      {
        id: "wordpress",
        name: "Managed WordPress + Plugins",
        plan: `${sites} site(s) · Hosting + plugins`,
        detail: "Managed WP hosting + paid SEO/forms/security stack",
        annualUsd: wpMonthly * 12,
        monthlyUsd: wpMonthly,
        affKey: null
      },
      {
        id: "webflow",
        name: "Webflow",
        plan: `${sites} × ${tier === "basic" ? "Basic" : "CMS"} + ${editors} seat(s)`,
        detail: "Per-site plan + workspace editor seats",
        annualUsd: webflowMonthly * 12,
        monthlyUsd: webflowMonthly,
        affKey: null
      },
      {
        id: "squarespace",
        name: "Squarespace",
        plan: `${sites} × ${tier === "basic" ? "Core" : "Plus"}`,
        detail: "All-in-one template hosting",
        annualUsd: sqMonthly * 12,
        monthlyUsd: sqMonthly,
        affKey: null
      },
      {
        id: "framer",
        name: "Framer",
        plan: `${sites} × ${tier === "basic" ? "Basic" : "Pro"} + ${editors} seat(s)`,
        detail: "Fast modern canvas · built-in CMS & animations",
        annualUsd: framerMonthly * 12,
        monthlyUsd: framerMonthly,
        affKey: "framer"
      }
    ];

    const currentRow = rows.find((r) => r.id === current);
    const sorted = [...rows].sort((a, b) => a.annualUsd - b.annualUsd);
    const bestRow = sorted[0];
    const savedUsd = Math.max(0, currentRow.annualUsd - bestRow.annualUsd);

    return { rows, currentRow, bestRow, savedUsd };
  }

  function renderComparison(containerId, result) {
    const container = document.getElementById(containerId);
    const maxAnnual = Math.max(1, ...result.rows.map((r) => r.annualUsd));

    container.innerHTML = [...result.rows]
      .sort((a, b) => Number(Boolean(a.ineligible)) - Number(Boolean(b.ineligible)) || a.annualUsd - b.annualUsd)
      .map((row) => {
        const isBest = row.id === result.bestRow.id;
        const isCurrent = row.id === result.currentRow.id;
        const isIneligible = Boolean(row.ineligible);
        const pct = Math.max(4, Math.round((row.annualUsd / maxAnnual) * 100));
        const aff = row.affKey ? cfg.affiliates[row.affKey] : null;
        const cta = aff
          ? `<a class="btn ${isBest ? "btn-primary" : "btn-secondary"} btn-sm" href="${aff.affiliateUrl}" target="_blank" rel="noopener noreferrer">Try ${row.name} →</a>`
          : `<span class="tag">Baseline</span>`;
        const bottomNote = isIneligible
          ? "No native paid-newsletter subscriptions (for free/marketing lists only)"
          : (aff ? aff.perk : row.detail);

        return `
          <div class="vendor-row ${isBest ? "best" : ""} ${isCurrent && !isBest ? "current" : ""} ${isIneligible ? "ineligible" : ""}">
            <div class="vendor-top">
              <div class="vendor-name">
                ${row.name}
                ${isBest ? '<span class="tag tag-best">Lowest TCO</span>' : ""}
                ${isCurrent ? '<span class="tag tag-current">Current</span>' : ""}
                ${isIneligible ? '<span class="tag tag-warn">No Paid Subs</span>' : ""}
              </div>
              <div class="vendor-price">
                <strong>${fmt(row.annualUsd)}/yr</strong>
                <span>${fmt(row.monthlyUsd, true)}/mo · ${row.plan}</span>
              </div>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
            <div class="vendor-bottom">
              <span>${bottomNote}</span>
              ${cta}
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderAll() {
    // Update outputs
    document.getElementById("autoRunsVal").textContent = state.auto.runs.toLocaleString();
    document.getElementById("autoStepsVal").textContent = `${state.auto.steps} steps`;
    document.getElementById("emailSubsVal").textContent = state.email.subs.toLocaleString();
    document.getElementById("emailSendsVal").textContent = `${state.email.sends} sends/mo`;
    document.getElementById("emailPaidRevVal").textContent = `${fmt(state.email.paidRev)}/mo`;
    const paidRevMarks = document.getElementById("emailPaidRevMarks");
    if (paidRevMarks) {
      paidRevMarks.innerHTML = `<span>${fmt(0)} (free list)</span><span>${fmt(2000)}</span><span>${fmt(10000)}</span><span>${fmt(25000)}</span>`;
    }
    document.getElementById("webSitesVal").textContent = `${state.web.sites} site${state.web.sites > 1 ? "s" : ""}`;
    document.getElementById("webEditorsVal").textContent = `${state.web.editors} extra`;

    // Automation
    const autoRes = calcAutomation();
    document.getElementById("autoWorkloadSummary").textContent = autoRes.summary;
    document.getElementById("autoHeadline").textContent = autoRes.savedUsd > 0
      ? `Switch from ${autoRes.currentRow.name} → ${autoRes.bestRow.name}`
      : `${autoRes.currentRow.name} is already your lowest-TCO option`;
    document.getElementById("autoSavingsBadge").textContent = `${fmt(autoRes.savedUsd)} / yr saved`;
    renderComparison("autoComparisonList", autoRes);

    // Email
    const emailRes = calcEmail();
    document.getElementById("emailWorkloadSummary").textContent = emailRes.summary;
    document.getElementById("emailHeadline").textContent = emailRes.currentRow.ineligible
      ? `Run paid subs on ${emailRes.bestRow.name} (${fmt(emailRes.bestRow.annualUsd)}/yr)`
      : emailRes.savedUsd > 0
        ? `Switch from ${emailRes.currentRow.name} → ${emailRes.bestRow.name}`
        : `${emailRes.currentRow.name} is already your lowest-TCO option`;
    document.getElementById("emailSavingsBadge").textContent = `${fmt(emailRes.savedUsd)} / yr saved`;
    renderComparison("emailComparisonList", emailRes);

    // Web
    const webRes = calcWeb();
    document.getElementById("webHeadline").textContent = webRes.savedUsd > 0
      ? `Switch from ${webRes.currentRow.name} → ${webRes.bestRow.name}`
      : `${webRes.currentRow.name} is already your lowest-TCO option`;
    document.getElementById("webSavingsBadge").textContent = `${fmt(webRes.savedUsd)} / yr saved`;
    renderComparison("webComparisonList", webRes);

    // Full Audit
    const totalCurrent = autoRes.currentRow.annualUsd + emailRes.currentRow.annualUsd + webRes.currentRow.annualUsd;
    const totalBest = autoRes.bestRow.annualUsd + emailRes.bestRow.annualUsd + webRes.bestRow.annualUsd;
    const totalSaved = Math.max(0, totalCurrent - totalBest);

    document.getElementById("auditCurrentTotal").textContent = `${fmt(totalCurrent)}/yr`;
    document.getElementById("auditBestTotal").textContent = `${fmt(totalBest)}/yr`;
    document.getElementById("auditSavedTotal").textContent = `${fmt(totalSaved)}/yr`;
    document.getElementById("auditBadge").textContent = `Save ${fmt(totalSaved)}/yr`;

    const wedges = [
      { label: "Automation", res: autoRes },
      { label: "Email & Newsletter", res: emailRes },
      { label: "Websites", res: webRes }
    ];

    document.getElementById("auditBreakdown").innerHTML = wedges
      .map(({ label, res }) => {
        const aff = res.bestRow.affKey ? cfg.affiliates[res.bestRow.affKey] : null;
        return `
          <div class="audit-row">
            <div>
              <span class="eyebrow">${label}</span>
              <strong>${res.currentRow.name} (${fmt(res.currentRow.annualUsd)}/yr) → ${res.bestRow.name} (${fmt(res.bestRow.annualUsd)}/yr)</strong>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="savings-pill">+${fmt(res.savedUsd)}/yr</span>
              ${aff ? `<a class="btn btn-primary btn-sm" href="${aff.affiliateUrl}" target="_blank" rel="noopener noreferrer">Switch →</a>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    // Bind kit affiliate buttons
    document.querySelectorAll("[data-aff]").forEach((el) => {
      const key = el.getAttribute("data-aff");
      if (cfg.affiliates[key]) {
        el.setAttribute("href", cfg.affiliates[key].affiliateUrl);
      }
    });

    // Store latest summary for clipboard copy
    window.__STACKSWITCH_REPORT__ = [
      `StackSwitch 12-Month SaaS Burn Audit (${state.currency})`,
      `------------------------------------------------`,
      `Automation: ${autoRes.currentRow.name} (${fmt(autoRes.currentRow.annualUsd)}/yr) -> ${autoRes.bestRow.name} (${fmt(autoRes.bestRow.annualUsd)}/yr) | Save ${fmt(autoRes.savedUsd)}/yr`,
      `Email:      ${emailRes.currentRow.name} (${fmt(emailRes.currentRow.annualUsd)}/yr) -> ${emailRes.bestRow.name} (${fmt(emailRes.bestRow.annualUsd)}/yr) | Save ${fmt(emailRes.savedUsd)}/yr`,
      `Websites:   ${webRes.currentRow.name} (${fmt(webRes.currentRow.annualUsd)}/yr) -> ${webRes.bestRow.name} (${fmt(webRes.bestRow.annualUsd)}/yr) | Save ${fmt(webRes.savedUsd)}/yr`,
      `------------------------------------------------`,
      `Total Potential Savings: ${fmt(totalSaved)}/yr`,
      `Run your own math: StackSwitch (ref: ${cfg.trackingId})`
    ].join("\n");
  }

  // Tabs
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(`panel-${btn.dataset.tab}`).classList.add("active");
    });
  });

  // Inputs
  document.getElementById("currencySelect").addEventListener("change", (e) => {
    state.currency = e.target.value;
    renderAll();
  });

  const bindRange = (id, group, key) => {
    document.getElementById(id).addEventListener("input", (e) => {
      state[group][key] = Number(e.target.value);
      renderAll();
    });
  };
  const bindSelect = (id, group, key) => {
    document.getElementById(id).addEventListener("change", (e) => {
      state[group][key] = e.target.value;
      renderAll();
    });
  };

  bindRange("autoRuns", "auto", "runs");
  bindRange("autoSteps", "auto", "steps");
  bindSelect("autoCurrent", "auto", "current");

  bindRange("emailSubs", "email", "subs");
  bindRange("emailSends", "email", "sends");
  bindRange("emailPaidRev", "email", "paidRev");
  bindSelect("emailCurrent", "email", "current");

  bindRange("webSites", "web", "sites");
  bindRange("webEditors", "web", "editors");
  bindSelect("webTier", "web", "tier");
  bindSelect("webCurrent", "web", "current");

  document.getElementById("copyReportBtn").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(window.__STACKSWITCH_REPORT__);
      btn.textContent = "Copied to Clipboard ✓";
      setTimeout(() => (btn.textContent = "Copy Shareable Report"), 2000);
    } catch {
      btn.textContent = "Select & Copy Ready";
    }
  });

  renderAll();
})();
