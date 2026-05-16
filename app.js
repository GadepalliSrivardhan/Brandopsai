const brandData = {
  nova: {
    name: "Nova & Co.",
    type: "D2C skincare",
    mark: "N",
    metrics: [
      ["Revenue", "$284k", "+18.4%"],
      ["Conversion", "4.8%", "+0.9 pts"],
      ["Repeat rate", "37%", "+6.1%"],
      ["CAC", "$31", "-8.2%"],
      ["NPS", "62", "+5"],
      ["Open actions", "7", "3 urgent"],
    ],
    signals: [
      ["Retention lift", "Serum bundle buyers are 2.4x more likely to repurchase within 45 days.", "green"],
      ["Offer pressure", "GlowLab launched a 20% bundle promo that overlaps your hero SKU.", "amber"],
      ["Creative fatigue", "Paid social CTR dropped on two top ads after 19 days live.", "coral"],
      ["Review theme", "Customers love texture, but want clearer routine instructions.", "blue"],
    ],
    actions: [
      ["Launch refill flow", "Send replenishment email sequence to serum buyers on day 32."],
      ["Refresh paid social", "Create three new UGC hooks around texture and visible glow."],
      ["Update PDP", "Add a morning/evening routine block above reviews."],
      ["Counter competitor promo", "Bundle cleanser + serum with free mini moisturizer."],
    ],
    campaigns: [
      { name: "45-day Refill Loop", goal: "Increase repeat purchases", channel: "Email + SMS", owner: "Retention", status: "Live", impact: "$42k projected" },
      { name: "Glow Routine Bundle", goal: "Defend premium bundle demand", channel: "Shopify + Paid social", owner: "Growth", status: "Review", impact: "$58k projected" },
    ],
    content: [
      { channel: "Instagram caption", title: "Routine clarity post", status: "Review", copy: "Your glow routine should feel simple: cleanse, serum, seal. Save this 3-step evening reset for your next skin-care shelf refresh." },
      { channel: "Email sequence", title: "Refill reminder", status: "Approved", copy: "You are right on time for your next serum refill. Keep the streak going with a subscriber-only bundle." },
    ],
    clusters: [
      ["Routine confusion", 78, "Shoppers ask when to use serum, moisturizer, and SPF together."],
      ["Texture praise", 91, "Positive reviews repeatedly mention lightweight feel and fast absorption."],
      ["Bundle sensitivity", 64, "Customers compare bundle value against competitor discounts."],
    ],
    competitors: [
      ["GlowLab", "20% serum bundle promo", "High", "Respond with value-added bundle instead of matching discount."],
      ["KindSkin", "New dermatologist-led landing page", "Medium", "Add expert proof and routine education to PDP."],
      ["Luma Rituals", "Creator content spike on TikTok", "Medium", "Brief creators on texture demo and refill story."],
      ["PureTone", "Free shipping threshold lowered", "Low", "Test threshold messaging in cart drawer."],
    ],
  },
  atlas: {
    name: "AtlasCloud",
    type: "B2B SaaS",
    mark: "A",
    metrics: [
      ["Pipeline", "$1.8M", "+12.0%"],
      ["MQL to SQL", "31%", "+4 pts"],
      ["Win rate", "24%", "-2 pts"],
      ["Sales cycle", "42d", "-6d"],
      ["Expansion", "$210k", "+16%"],
      ["Open actions", "9", "4 urgent"],
    ],
    signals: [
      ["Lead quality", "Compliance content is producing the highest SQL acceptance rate.", "green"],
      ["Pipeline risk", "Mid-market deals are stalling after technical evaluation.", "amber"],
      ["Competitor claim", "Northstar is pushing a faster implementation message.", "coral"],
      ["Customer theme", "Buyers need clearer migration proof before procurement.", "blue"],
    ],
    actions: [
      ["Create migration proof page", "Turn two customer wins into a technical validation landing page."],
      ["Sales enablement sprint", "Ship objection cards for security, migration, and time-to-value."],
      ["Retarget evaluators", "Launch LinkedIn ads to open opportunities in technical review."],
      ["Expansion sequence", "Trigger CSM playbook for accounts with 80% feature adoption."],
    ],
    campaigns: [
      { name: "Migration Confidence Sprint", goal: "Improve lead quality", channel: "LinkedIn + Sales", owner: "Demand Gen", status: "Review", impact: "$390k influenced" },
      { name: "Compliance Proof Webinar", goal: "Create qualified pipeline", channel: "Webinar + Email", owner: "Marketing", status: "Live", impact: "$510k pipeline" },
    ],
    content: [
      { channel: "LinkedIn post", title: "Migration proof", status: "Review", copy: "The fastest implementation is the one your security team can trust. Here is how AtlasCloud gets teams live without cutting corners." },
      { channel: "Ad copy", title: "Procurement-safe claim", status: "Approved", copy: "From technical evaluation to go-live in 30 days, with migration support your IT team can inspect." },
    ],
    clusters: [
      ["Migration risk", 84, "Prospects need proof that switching will not disrupt revenue operations."],
      ["Security clarity", 76, "Buyers ask for clearer compliance evidence earlier in the funnel."],
      ["Time-to-value", 69, "Closed-won accounts mention fast implementation as a deciding factor."],
    ],
    competitors: [
      ["Northstar CRM", "Fast implementation campaign", "High", "Publish migration timeline proof and security checklist."],
      ["RelayOps", "New sales-assist feature", "Medium", "Compare workflow automation depth in sales deck."],
      ["StackPilot", "Procurement guide launched", "Medium", "Create CFO-facing ROI one-pager."],
      ["CoreDesk", "Lower-seat startup plan", "Low", "Keep enterprise value narrative focused on implementation."],
    ],
  },
  pulse: {
    name: "PulseWorks",
    type: "Growth agency",
    mark: "P",
    metrics: [
      ["Client revenue", "$2.4M", "+9.8%"],
      ["Active clients", "18", "+2"],
      ["Report time", "4.5h", "-63%"],
      ["At-risk accounts", "3", "-1"],
      ["Approval SLA", "22h", "-8h"],
      ["Open actions", "14", "6 urgent"],
    ],
    signals: [
      ["Client proof", "Three accounts exceeded forecast after creative refresh.", "green"],
      ["Approval drag", "Two client teams are delaying time-sensitive campaign launches.", "amber"],
      ["Reporting gap", "Paid search and Shopify numbers disagree for two accounts.", "coral"],
      ["Expansion chance", "Retention work is outperforming acquisition on premium clients.", "blue"],
    ],
    actions: [
      ["Create executive summaries", "Send one-page growth briefs to all premium clients."],
      ["Escalate approvals", "Flag delayed launch approvals with impact estimates."],
      ["Normalize reporting", "Reconcile paid search and Shopify attribution windows."],
      ["Package retention offer", "Create add-on proposal for retention lifecycle audits."],
    ],
    campaigns: [
      { name: "Premium Client QBR Pack", goal: "Improve retention", channel: "Reports + Loom", owner: "Strategy", status: "Live", impact: "$92k retained" },
      { name: "Retention Audit Add-on", goal: "Expand accounts", channel: "Email + Sales", owner: "Client Success", status: "Review", impact: "$130k upsell" },
    ],
    content: [
      { channel: "Email sequence", title: "QBR invite", status: "Approved", copy: "Your latest growth brief is ready. We found three retention moves that could outperform your next acquisition sprint." },
      { channel: "LinkedIn post", title: "Agency POV", status: "Review", copy: "The best client reports do not recap activity. They show what changed, why it changed, and the next decision." },
    ],
    clusters: [
      ["Approval delay", 73, "Clients respond faster when impact cost is attached to the approval request."],
      ["Retention upside", 88, "Premium accounts show stronger gains from lifecycle work than ad scaling."],
      ["Report clarity", 81, "Stakeholders prefer one-page briefs over channel-by-channel exports."],
    ],
    competitors: [
      ["NorthPeak Agency", "White-label analytics push", "Medium", "Position BrandOps reports as strategy-led, not dashboard-led."],
      ["GrowthNest", "Flat-fee D2C offer", "Low", "Emphasize senior strategy and operational workflow."],
      ["SignalHouse", "Creator network launch", "Medium", "Bundle creator testing into paid social retainers."],
      ["BrightOps", "Free audit campaign", "High", "Run selective audit offer for high-fit prospects."],
    ],
  },
};

const viewMeta = {
  command: ["Command Center", "Your weekly growth health, risks, and recommended actions."],
  campaigns: ["Campaign Planner", "Plan channel-specific growth campaigns from brand signals."],
  content: ["Content Engine", "Draft, review, and approve content for campaign execution."],
  customers: ["Customer Voice", "Turn reviews, comments, tickets, and calls into action."],
  forecast: ["Forecast Lab", "Model budget shifts, demand pressure, and channel allocation."],
  ops: ["Growth Ops", "Run the weekly operating rhythm across owners, tasks, and decisions."],
  competitors: ["Competitor Monitor", "Track market moves and recommended counter-actions."],
  reports: ["Executive Reports", "Create board-ready weekly growth summaries."],
};

const deepData = {
  nova: {
    connectors: [["Shopify", "Synced 8m ago", "Orders, products, repeat purchase cohorts"], ["Meta Ads", "Synced 21m ago", "Creative fatigue, CAC, ROAS, audience overlap"], ["Klaviyo", "Synced 14m ago", "Email revenue, flows, deliverability, segments"], ["Gorgias", "Synced 1h ago", "Tickets, objections, refunds, shipping friction"]],
    funnel: [["Traffic", "184k", 92, "Paid social quality rose after creator refresh."], ["PDP view", "61k", 67, "Routine education is still the biggest drop-off point."], ["Add cart", "12.8k", 49, "Bundle value messaging improves cart intent."], ["Purchase", "8.9k", 38, "Repeat buyers are carrying margin this week."]],
    forecast: [["Week 1", 284, 62], ["Week 2", 301, 68], ["Week 3", 318, 73], ["Week 4", 344, 81], ["Week 5", 371, 88]],
    channels: [["Email", "34%", "Highest margin channel; scale refill and winback flows."], ["Paid social", "28%", "Refresh hooks every 14 days to avoid CTR decay."], ["Creator", "22%", "Prioritize texture demos and routine education."], ["Search", "16%", "Protect branded terms against discount-led competitors."]],
    budgets: [["Move $12k into retention", "Projected +$38k revenue with lower CAC exposure."], ["Hold discount depth below 12%", "Margin loss increases faster than conversion after this point."], ["Fund UGC testing", "Three new creative angles required before next spend lift."]],
    ops: [["Monday", "Review retention cohorts and competitor offer pressure.", "Growth"], ["Tuesday", "Approve PDP education block and new serum bundle.", "Brand"], ["Wednesday", "Launch creator briefs and paid social refresh.", "Content"], ["Friday", "Read conversion, margin, and review movement.", "Exec"]],
    owners: [["Asha", "Growth", 78, "Campaign launch, paid social refresh"], ["Mira", "Retention", 64, "Refill flow, subscriber bundle"], ["Dev", "Content", 52, "UGC briefs, routine copy"]],
    feedback: [["Review", "The serum feels amazing, but I was not sure whether to use it before moisturizer."], ["Ticket", "Can you explain how often I should reorder the bundle?"], ["Comment", "I would buy the set if there was a simple morning routine guide."]],
  },
  atlas: {
    connectors: [["HubSpot", "Synced 6m ago", "Pipeline, source quality, opportunity stages"], ["Salesforce", "Synced 19m ago", "Enterprise deal movement and expansion"], ["Gong", "Synced 32m ago", "Call objections, competitor mentions, next steps"], ["LinkedIn Ads", "Synced 11m ago", "Account engagement, CPL, campaign influence"]],
    funnel: [["Visitors", "92k", 84, "Compliance content is attracting high-fit accounts."], ["MQL", "4.8k", 58, "Technical evaluation content improves conversion."], ["SQL", "1.5k", 42, "Migration proof is the missing handoff asset."], ["Closed won", "$1.8M", 26, "Procurement objections slow late-stage momentum."]],
    forecast: [["Week 1", 1800, 51], ["Week 2", 1920, 58], ["Week 3", 2050, 63], ["Week 4", 2210, 71], ["Week 5", 2380, 78]],
    channels: [["LinkedIn", "31%", "Best source for compliance-led enterprise demand."], ["Webinars", "26%", "Use migration proof as registration and sales follow-up."], ["Sales email", "24%", "Personalize by technical evaluation stage."], ["Search", "19%", "Capture high-intent implementation comparisons."]],
    budgets: [["Shift 18% to ABM", "Target open opportunities in technical evaluation."], ["Create proof asset", "Expected to reduce sales cycle by 5 to 8 days."], ["Retarget evaluators", "Highest near-term pipeline influence opportunity."]],
    ops: [["Monday", "Inspect late-stage deal blockers and call themes.", "Revenue"], ["Tuesday", "Publish migration proof and security one-pager.", "Marketing"], ["Thursday", "Run sales enablement on implementation objections.", "Sales"], ["Friday", "Review SQL acceptance and pipeline stage movement.", "Exec"]],
    owners: [["Ravi", "Demand Gen", 72, "ABM campaign, LinkedIn tests"], ["Leah", "Product Marketing", 81, "Migration proof, sales cards"], ["Sam", "Revenue Ops", 57, "Pipeline QA, attribution"]],
    feedback: [["Sales call", "We like the product, but migration risk is the board-level blocker."], ["Deal note", "Security team asked for implementation proof before procurement review."], ["Lost reason", "Competitor claimed a faster setup path with less IT involvement."]],
  },
  pulse: {
    connectors: [["Client Shopify", "Synced 16m ago", "Revenue, product, retention by account"], ["Looker Studio", "Synced 41m ago", "Client reporting and blended dashboards"], ["Slack", "Synced 3m ago", "Approval delays and account risk signals"], ["Meta Ads", "Synced 24m ago", "Creative testing, CPA, spend pacing"]],
    funnel: [["Client requests", "86", 79, "Most requests are reporting and creative approvals."], ["Strategy briefs", "42", 62, "Premium clients need clearer decision framing."], ["Approved tests", "28", 47, "Approval SLA is the operational bottleneck."], ["Revenue actions", "$2.4M", 35, "Retention recommendations are outperforming acquisition."]],
    forecast: [["Week 1", 2400, 66], ["Week 2", 2520, 70], ["Week 3", 2630, 74], ["Week 4", 2790, 82], ["Week 5", 2960, 87]],
    channels: [["Lifecycle", "36%", "Best incremental value for premium clients."], ["Paid social", "27%", "Needs faster approval rhythm to unlock tests."], ["Reporting", "22%", "Executive briefs reduce churn risk."], ["Sales", "15%", "Package retention audit as expansion offer."]],
    budgets: [["Add strategy capacity", "Protect premium accounts with faster QBR delivery."], ["Package retention audit", "Expected +$130k expansion pipeline."], ["Automate report QA", "Reduce manual reporting time by another 35%."]],
    ops: [["Monday", "Rank account risk and expansion opportunities.", "Strategy"], ["Tuesday", "Send approval impact notes to delayed clients.", "Client Success"], ["Wednesday", "Ship QBR briefs for premium accounts.", "Reporting"], ["Friday", "Review client revenue actions and renewal risk.", "Leadership"]],
    owners: [["Ira", "Strategy", 86, "QBRs, retention audit"], ["Noah", "Client Success", 69, "Approvals, renewal risk"], ["Tara", "Reporting", 74, "Executive briefs, QA"]],
    feedback: [["Client Slack", "Can you summarize the three decisions we need to make this week?"], ["QBR note", "The report is useful when it tells us what to do next, not just what happened."], ["Approval", "Please show the cost of waiting before escalating the creative test."]],
  },
};

restoreCustomWorkspace();

let activeBrand = localStorage.getItem("brandops-brand") || "nova";
let state = loadState();

if (!brandData[activeBrand]) {
  activeBrand = "nova";
}

Object.entries(brandData).forEach(([key, value]) => {
  if (!state[key]) {
    state[key] = {
      actionsDone: [],
      campaigns: [...value.campaigns],
      content: [...value.content],
      report: "",
    };
  }
});

function loadState() {
  const saved = localStorage.getItem("brandops-state");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      localStorage.removeItem("brandops-state");
    }
  }
  return Object.fromEntries(
    Object.entries(brandData).map(([key, value]) => [
      key,
      {
        actionsDone: [],
        campaigns: [...value.campaigns],
        content: [...value.content],
        report: "",
      },
    ])
  );
}

function saveState() {
  localStorage.setItem("brandops-state", JSON.stringify(state));
  localStorage.setItem("brandops-brand", activeBrand);
}

function currentBrand() {
  return brandData[activeBrand];
}

function currentWorkspace() {
  return state[activeBrand];
}

function restoreCustomWorkspace() {
  const saved = localStorage.getItem("brandops-custom-workspace");
  if (!saved) return;
  try {
    const workspace = JSON.parse(saved);
    brandData.custom = workspace.brand;
    deepData.custom = workspace.deep;
  } catch {
    localStorage.removeItem("brandops-custom-workspace");
  }
}

function renderWorkspaceOptions() {
  const select = document.getElementById("brandSelect");
  const labels = {
    nova: "Nova & Co. D2C",
    atlas: "AtlasCloud B2B",
    pulse: "PulseWorks Agency",
    custom: brandData.custom ? `${brandData.custom.name} workspace` : null,
  };
  select.innerHTML = Object.keys(brandData)
    .map((key) => `<option value="${key}">${labels[key] || brandData[key].name}</option>`)
    .join("");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function openOnboarding() {
  document.getElementById("onboardingModal").classList.add("open");
  document.getElementById("onboardingModal").setAttribute("aria-hidden", "false");
  document.getElementById("companyNameInput").focus();
}

function closeOnboarding() {
  document.getElementById("onboardingModal").classList.remove("open");
  document.getElementById("onboardingModal").setAttribute("aria-hidden", "true");
}

function companyKindLabel(type, industry) {
  if (type === "B2B") return `B2B ${industry}`;
  if (type === "Agency") return `${industry} agency`;
  return `D2C ${industry}`;
}

function buildCustomWorkspace(input) {
  const isB2B = input.type === "B2B";
  const isAgency = input.type === "Agency";
  const mark = input.name.trim().charAt(0).toUpperCase() || "C";
  const revenueLabel = isB2B ? "Pipeline" : isAgency ? "Client revenue" : "Revenue";
  const conversionLabel = isB2B ? "MQL to SQL" : isAgency ? "Approval SLA" : "Conversion";
  const channels = isB2B
    ? ["LinkedIn", "Webinars", "Sales email", "Search"]
    : isAgency
      ? ["Lifecycle", "Paid social", "Reporting", "Sales"]
      : ["Email", "Paid social", "Creator", "Search"];
  const connectorRows = input.connectors.length ? input.connectors : ["Website Analytics", "CRM", "Ad Platform"];

  const brand = {
    name: input.name,
    type: companyKindLabel(input.type, input.industry),
    mark,
    metrics: [
      [revenueLabel, input.revenue, "+8.6%"],
      [conversionLabel, isB2B ? "29%" : isAgency ? "20h" : "3.9%", "+3 pts"],
      [isB2B ? "Win rate" : isAgency ? "Active clients" : "Repeat rate", isB2B ? "22%" : isAgency ? "12" : "28%", "+4.2%"],
      [isB2B ? "Sales cycle" : isAgency ? "Report time" : "CAC", isB2B ? "46d" : isAgency ? "5.2h" : "$38", "-7.4%"],
      ["Brand health", "76", "+6"],
      ["Open actions", "8", "4 urgent"],
    ],
    signals: [
      ["Growth constraint", `${input.challenge} is limiting ${input.goal.toLowerCase()} and should become this week's operating priority.`, "amber"],
      ["Audience intent", `${input.industry} buyers are engaging most with proof-led and problem-aware messaging.`, "green"],
      ["Execution gap", `The team has enough signal to act, but needs clearer owners, timelines, and channel focus.`, "coral"],
      ["Customer theme", `Customers need a simpler reason to believe before they convert or expand.`, "blue"],
    ],
    actions: [
      ["Create growth brief", `Turn ${input.challenge.toLowerCase()} into a one-page campaign brief with KPI, owner, and deadline.`],
      ["Launch focused campaign", `Run a 14-day ${channels[0]} and ${channels[1]} sprint for ${input.goal.toLowerCase()}.`],
      ["Update conversion page", `Add proof, objection handling, and a clearer next step for ${input.industry} buyers.`],
      ["Review weekly report", "Compare forecast, channel movement, customer voice, and competitor pressure every Friday."],
    ],
    campaigns: [
      { name: `${input.goal} Sprint`, goal: input.goal, channel: `${channels[0]} + ${channels[1]}`, owner: "Growth", status: "Review", impact: isB2B ? "$180k pipeline" : isAgency ? "$74k retained" : "$32k revenue" },
      { name: `${input.industry} Proof Campaign`, goal: `Reduce ${input.challenge}`, channel: `${channels[2]} + ${channels[3]}`, owner: "Marketing", status: "Review", impact: isB2B ? "$95k influenced" : isAgency ? "$48k expansion" : "$21k projected" },
    ],
    content: [
      { channel: isB2B ? "LinkedIn post" : "Instagram caption", title: `${input.industry} proof post`, status: "Review", copy: `${input.name} helps ${input.industry} buyers move past ${input.challenge.toLowerCase()} with a clearer path to ${input.goal.toLowerCase()}.` },
      { channel: "Email sequence", title: "Decision-maker follow-up", status: "Review", copy: `This week, focus on one decision: remove ${input.challenge.toLowerCase()} and make the next action obvious.` },
    ],
    clusters: [
      [input.challenge, 84, `Customer and team signals repeatedly point to ${input.challenge.toLowerCase()} as the highest-friction issue.`],
      ["Proof demand", 76, `Buyers want evidence that ${input.name} can deliver ${input.goal.toLowerCase()} before they commit.`],
      ["Channel clarity", 68, `The strongest channels need a tighter message and a weekly owner cadence.`],
    ],
    competitors: [
      ["Closest competitor", `Positioning around ${input.challenge.toLowerCase()}`, "High", `Counter with proof, clearer ROI, and faster time-to-value.`],
      ["Price-led alternative", "Discount-heavy offer", "Medium", "Avoid matching discount first; add value and reduce perceived risk."],
      ["Content leader", `${input.industry} education push`, "Medium", "Publish practical guides and conversion-focused proof."],
      ["Niche player", "Audience-specific landing page", "Low", "Create segmented messaging for the highest-value audience."],
    ],
  };

  const deep = {
    connectors: connectorRows.map((connector, index) => [
      connector,
      `Connected ${index + 4}m ago`,
      `${connector} signals are mapped into campaigns, reports, and forecast recommendations.`,
    ]),
    funnel: [
      ["Awareness", "100%", 86, `${channels[0]} is the current strongest top-of-funnel source.`],
      ["Interest", "48%", 62, `Interest drops when ${input.challenge.toLowerCase()} is not addressed early.`],
      ["Intent", "21%", 44, `Proof and clearer offer framing should improve qualified intent.`],
      ["Conversion", "9%", 31, `${input.goal} depends on removing the top conversion blocker.`],
    ],
    forecast: [["Week 1", 100, 55], ["Week 2", 112, 62], ["Week 3", 126, 68], ["Week 4", 141, 74], ["Week 5", 158, 82]],
    channels: channels.map((channel, index) => [
      channel,
      `${[32, 26, 23, 19][index]}%`,
      `${channel} should focus on ${input.goal.toLowerCase()} with objection-led creative.`,
    ]),
    budgets: [
      [`Move budget into ${channels[0]}`, `Expected to improve ${input.goal.toLowerCase()} while directly addressing ${input.challenge.toLowerCase()}.`],
      ["Create proof assets", `Use testimonials, numbers, demos, or case studies to reduce buyer hesitation.`],
      ["Run a 14-day test", "Use one KPI, one owner, and one weekly report instead of scattered experiments."],
    ],
    ops: [
      ["Monday", `Review ${input.challenge.toLowerCase()} evidence and pick one KPI.`, "Growth"],
      ["Tuesday", `Approve campaign brief for ${input.goal.toLowerCase()}.`, "Marketing"],
      ["Wednesday", `Launch ${channels[0]} and ${channels[1]} tests.`, "Content"],
      ["Friday", "Review forecast, funnel movement, and customer voice.", "Leadership"],
    ],
    owners: [
      ["Growth Lead", "Growth", 74, `${input.goal} campaign and KPI review`],
      ["Marketing Lead", "Marketing", 63, "Proof assets, content, landing page"],
      ["Ops Lead", "Operations", 56, "Connectors, reporting, weekly rhythm"],
    ],
    feedback: [
      ["Customer signal", `I am interested, but ${input.challenge.toLowerCase()} makes the decision harder.`],
      ["Sales note", `Prospects ask for proof before committing to ${input.goal.toLowerCase()}.`],
      ["Team note", "The next step is clearer when there is one owner and one campaign brief."],
    ],
  };

  return { brand, deep };
}

function createCustomWorkspace(input) {
  const workspace = buildCustomWorkspace(input);
  brandData.custom = workspace.brand;
  deepData.custom = workspace.deep;
  state.custom = {
    actionsDone: [],
    campaigns: [...workspace.brand.campaigns],
    content: [...workspace.brand.content],
    report: "",
  };
  activeBrand = "custom";
  localStorage.setItem("brandops-custom-workspace", JSON.stringify(workspace));
  saveState();
  renderAll();
  switchView("command");
  closeOnboarding();
  showToast(`${workspace.brand.name} workspace created`);
}

function renderBrandShell() {
  const brand = currentBrand();
  renderWorkspaceOptions();
  document.getElementById("brandName").textContent = brand.name;
  document.getElementById("brandType").textContent = brand.type;
  document.querySelector(".workspace-logo").textContent = brand.mark;
  document.getElementById("brandSelect").value = activeBrand;
}

function renderMetrics() {
  const grid = document.getElementById("metricGrid");
  grid.innerHTML = currentBrand()
    .metrics.map(
      ([label, value, change]) => `
        <article class="metric-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <p>${change}</p>
        </article>
      `
    )
    .join("");
}

function renderSignals() {
  const board = document.getElementById("signalBoard");
  board.innerHTML = currentBrand()
    .signals.map(
      ([title, body, color]) => `
        <div class="signal-card">
          <span class="dot ${color}"></span>
          <div>
            <strong>${title}</strong>
            <p>${body}</p>
          </div>
        </div>
      `
    )
    .join("");
}

function renderActions() {
  const workspace = currentWorkspace();
  const list = document.getElementById("actionList");
  list.innerHTML = currentBrand()
    .actions.map((item, index) => {
      const checked = workspace.actionsDone.includes(index) ? "checked" : "";
      return `
        <label class="action-item">
          <input type="checkbox" data-action="${index}" ${checked} />
          <span>
            <strong>${item[0]}</strong>
            <p>${item[1]}</p>
          </span>
        </label>
      `;
    })
    .join("");
  const openCount = currentBrand().actions.length - workspace.actionsDone.length;
  document.getElementById("actionCount").textContent = `${openCount} open`;
}

function renderConnectors() {
  const connectors = deepData[activeBrand].connectors;
  document.getElementById("connectorHealth").textContent = `${connectors.length} synced`;
  document.getElementById("connectorList").innerHTML = connectors
    .map(
      ([name, status, detail]) => `
        <article class="connector-card">
          <div class="connector-top">
            <strong>${name}</strong>
            <span class="status-pill Approved">${status}</span>
          </div>
          <p>${detail}</p>
        </article>
      `
    )
    .join("");
}

function renderFunnel() {
  document.getElementById("funnelList").innerHTML = deepData[activeBrand].funnel
    .map(
      ([stage, value, score, note]) => `
        <article class="funnel-step">
          <strong>${stage}</strong>
          <div>
            <div class="funnel-bar"><span style="width: ${score}%"></span></div>
            <p>${note}</p>
          </div>
          <span>${value}</span>
        </article>
      `
    )
    .join("");
}

function renderCampaigns() {
  const campaigns = currentWorkspace().campaigns;
  document.getElementById("campaignCount").textContent = `${campaigns.length} plans`;
  document.getElementById("campaignList").innerHTML = campaigns
    .map(
      (campaign, index) => `
        <article class="campaign-card">
          <div class="campaign-top">
            <div>
              <h3>${campaign.name}</h3>
              <span class="campaign-meta">${campaign.goal} - ${campaign.channel}</span>
            </div>
            <span class="status-pill ${campaign.status}">${campaign.status}</span>
          </div>
          <p>Owner: ${campaign.owner}. Expected impact: ${campaign.impact}.</p>
          <button data-launch="${index}">${campaign.status === "Live" ? "Mark reviewed" : "Launch campaign"}</button>
        </article>
      `
    )
    .join("");
  renderCampaignBrief();
}

function renderCampaignBrief() {
  const brand = currentBrand();
  const campaign = currentWorkspace().campaigns[0];
  const cluster = brand.clusters[0];
  const competitor = brand.competitors[0];
  document.getElementById("campaignBrief").innerHTML = [
    ["Audience", `${brand.type} buyers showing ${cluster[0].toLowerCase()} and high purchase intent.`],
    ["Message", `${campaign.name} should lead with ${brand.signals[0][0].toLowerCase()} and remove the top objection before asking for conversion.`],
    ["Offer", `Use ${campaign.channel} with a controlled test window and ${campaign.impact} as the success case.`],
    ["Proof", cluster[2]],
    ["Risk", `${competitor[0]}: ${competitor[1]}.`],
    ["KPI", `Primary goal: ${campaign.goal}. Secondary goal: improve the next funnel constraint.`],
  ]
    .map(
      ([title, body]) => `
        <article class="brief-section">
          <span>${title}</span>
          <p>${body}</p>
        </article>
      `
    )
    .join("");
}

function renderContent() {
  document.getElementById("contentGrid").innerHTML = currentWorkspace()
    .content.map(
      (item, index) => `
        <article class="content-card">
          <div class="content-top">
            <span>${item.channel}</span>
            <span class="status-pill ${item.status}">${item.status}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.copy}</p>
          <button data-approve="${index}">${item.status === "Approved" ? "Approved" : "Approve"}</button>
        </article>
      `
    )
    .join("");
}

function renderCustomers() {
  document.getElementById("clusterList").innerHTML = currentBrand()
    .clusters.map(
      ([name, score, body]) => `
        <article class="cluster-item">
          <span>${score}% signal strength</span>
          <h3>${name}</h3>
          <p>${body}</p>
          <progress max="100" value="${score}"></progress>
        </article>
      `
    )
    .join("");
  document.getElementById("objectionBrief").textContent =
    `${currentBrand().name} should prioritize the highest-signal customer theme this week, convert it into a campaign angle, and update the sales or product page experience before increasing spend.`;
  document.getElementById("feedbackFeed").innerHTML = deepData[activeBrand].feedback
    .map(
      ([source, quote]) => `
        <article class="evidence-item">
          <span>${source}</span>
          <p>${quote}</p>
        </article>
      `
    )
    .join("");
}

function renderCompetitors() {
  document.getElementById("competitorGrid").innerHTML = currentBrand()
    .competitors.map(
      ([name, move, threat, action]) => `
        <article class="competitor-card">
          <span>${threat} threat</span>
          <strong>${name}</strong>
          <p><b>Move:</b> ${move}</p>
          <p><b>Counter:</b> ${action}</p>
        </article>
      `
    )
    .join("");
}

function renderForecast() {
  const budget = Number(document.getElementById("budgetRange")?.value || 12);
  const discount = Number(document.getElementById("discountRange")?.value || 8);
  const lift = Math.max(-12, Math.round(budget * 0.42 - discount * 0.28));
  document.getElementById("budgetValue").textContent = `${budget > 0 ? "+" : ""}${budget}%`;
  document.getElementById("discountValue").textContent = `${discount}%`;
  document.getElementById("forecastScenario").textContent = lift >= 8 ? "Upside case" : lift < 0 ? "Risk case" : "Base case";
  document.getElementById("forecastChart").innerHTML = deepData[activeBrand].forecast
    .map(([week, value, confidence]) => {
      const adjusted = Math.round(value * (1 + lift / 100));
      return `
        <div class="forecast-row">
          <strong>${week}</strong>
          <div class="forecast-bar"><span style="width: ${confidence}%"></span></div>
          <span>${formatForecastValue(adjusted)}</span>
        </div>
      `;
    })
    .join("");
  document.getElementById("scenarioOutput").innerHTML =
    `<b>Modeled impact:</b> ${lift > 0 ? "+" : ""}${lift}% expected movement. ` +
    `${lift >= 8 ? "This is worth funding if campaign approvals stay under 24 hours." : "Keep spend controlled until the top funnel constraint improves."}`;
}

function formatForecastValue(value) {
  return currentBrand().type.includes("B2B") || currentBrand().type.includes("agency")
    ? `$${(value / 1000).toFixed(1)}M`
    : `$${value}k`;
}

function renderChannels() {
  document.getElementById("channelList").innerHTML = deepData[activeBrand].channels
    .map(
      ([name, share, note]) => `
        <article class="channel-row">
          <span>${share} allocation</span>
          <strong>${name}</strong>
          <p>${note}</p>
        </article>
      `
    )
    .join("");
  document.getElementById("budgetList").innerHTML = deepData[activeBrand].budgets
    .map(
      ([name, note]) => `
        <article class="budget-row">
          <span>Recommendation</span>
          <strong>${name}</strong>
          <p>${note}</p>
        </article>
      `
    )
    .join("");
}

function renderOps() {
  document.getElementById("opsBoard").innerHTML = deepData[activeBrand].ops
    .map(
      ([day, task, owner]) => `
        <article class="ops-item">
          <strong>${day}</strong>
          <p>${task}</p>
          <span>${owner}</span>
        </article>
      `
    )
    .join("");
  document.getElementById("ownerList").innerHTML = deepData[activeBrand].owners
    .map(
      ([name, role, load, work]) => `
        <article class="owner-card">
          <div class="owner-top">
            <strong>${name}</strong>
            <span>${role}</span>
          </div>
          <div class="owner-load"><span style="width: ${load}%"></span></div>
          <p>${work}</p>
        </article>
      `
    )
    .join("");
}

function buildCampaign(goal) {
  const brand = currentBrand();
  const signal = brand.signals[0][0];
  const channel = brand.type.includes("B2B") ? "LinkedIn + Sales email" : brand.type.includes("agency") ? "Client email + Report" : "Email + Paid social";
  const name = `${goal.split(" ").slice(0, 3).join(" ")} Sprint`;
  return {
    name,
    goal,
    channel,
    owner: brand.type.includes("agency") ? "Strategy" : "Growth",
    status: "Review",
    impact: brand.type.includes("B2B") ? "$220k pipeline" : "$36k revenue",
    source: signal,
  };
}

function buildContent(channel) {
  const brand = currentBrand();
  const campaign = currentWorkspace().campaigns[0]?.name || "Growth Sprint";
  const firstAction = brand.actions[0][0].toLowerCase();
  const tone = document.getElementById("contentTone")?.value || "Founder-led";
  return {
    channel,
    title: `${campaign} draft`,
    status: "Review",
    copy: `${tone} angle for ${brand.name}: customers are ready for a clearer next step. Use this ${channel.toLowerCase()} to ${firstAction} and move the audience from interest to action this week.`,
  };
}

function generateReport() {
  const brand = currentBrand();
  const workspace = currentWorkspace();
  const topMetric = brand.metrics[0];
  const topSignal = brand.signals[0];
  const risk = brand.signals.find((signal) => signal[2] === "amber" || signal[2] === "coral") || brand.signals[1];
  const campaign = workspace.campaigns[0];
  const contentApproved = workspace.content.filter((item) => item.status === "Approved").length;

  workspace.report = `
    <h3>${brand.name} weekly growth brief</h3>
    <p class="report-copy"><b>Headline:</b> ${topMetric[0]} is at ${topMetric[1]} (${topMetric[2]}), with ${topSignal[0].toLowerCase()} as the clearest growth lever.</p>
    <ul>
      <li><b>What changed:</b> ${topSignal[1]}</li>
      <li><b>Key risk:</b> ${risk[1]}</li>
      <li><b>Priority campaign:</b> ${campaign.name} across ${campaign.channel}, owned by ${campaign.owner}.</li>
      <li><b>Execution status:</b> ${workspace.actionsDone.length} actions completed and ${contentApproved} content assets approved.</li>
      <li><b>Forecast:</b> ${deepData[activeBrand].budgets[0][1]}</li>
      <li><b>Next decision:</b> Fund the highest-confidence campaign for seven days, then review conversion and customer voice movement.</li>
    </ul>
  `;
  saveState();
  renderReport();
  showToast("Executive report generated");
}

function renderReport() {
  const workspace = currentWorkspace();
  if (!workspace.report) {
    generateReport();
    return;
  }
  document.getElementById("reportOutput").innerHTML = workspace.report;
}

function renderAll() {
  renderBrandShell();
  renderMetrics();
  renderSignals();
  renderActions();
  renderConnectors();
  renderFunnel();
  renderCampaigns();
  renderContent();
  renderCustomers();
  renderCompetitors();
  renderForecast();
  renderChannels();
  renderOps();
  renderReport();
}

function switchView(view) {
  document.querySelectorAll(".app-nav button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  document.querySelectorAll(".view").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `view-${view}`);
  });
  document.getElementById("viewTitle").textContent = viewMeta[view][0];
  document.getElementById("viewSubtitle").textContent = viewMeta[view][1];
}

document.addEventListener("click", (event) => {
  const navButton = event.target.closest(".app-nav button");
  if (navButton) {
    switchView(navButton.dataset.view);
  }

  const solution = event.target.closest(".solution-card");
  if (solution) {
    document.querySelectorAll(".solution-card").forEach((card) => card.classList.remove("active"));
    solution.classList.add("active");
    const map = { d2c: "nova", b2b: "atlas", agency: "pulse" };
    activeBrand = map[solution.dataset.solution];
    saveState();
    renderAll();
    showToast(`Loaded ${currentBrand().name} workspace`);
  }

  const launch = event.target.closest("[data-launch]");
  if (launch) {
    const campaign = currentWorkspace().campaigns[Number(launch.dataset.launch)];
    campaign.status = campaign.status === "Live" ? "Review" : "Live";
    saveState();
    renderCampaigns();
    renderReport();
    showToast(`${campaign.name} is now ${campaign.status}`);
  }

  const approve = event.target.closest("[data-approve]");
  if (approve) {
    const item = currentWorkspace().content[Number(approve.dataset.approve)];
    item.status = "Approved";
    saveState();
    renderContent();
    renderReport();
    showToast("Content approved");
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "brandSelect") {
    activeBrand = event.target.value;
    saveState();
    renderAll();
    showToast(`Switched to ${currentBrand().name}`);
  }

  if (event.target.matches("[data-action]")) {
    const index = Number(event.target.dataset.action);
    const done = currentWorkspace().actionsDone;
    if (event.target.checked && !done.includes(index)) done.push(index);
    if (!event.target.checked) currentWorkspace().actionsDone = done.filter((item) => item !== index);
    saveState();
    renderActions();
    renderReport();
  }
});

document.getElementById("createCampaignBtn").addEventListener("click", () => {
  const goal = document.getElementById("campaignGoal").value;
  currentWorkspace().campaigns.unshift(buildCampaign(goal));
  saveState();
  renderCampaigns();
  showToast("Campaign plan created");
});

document.getElementById("planCampaignBtn").addEventListener("click", () => {
  switchView("campaigns");
  document.getElementById("dashboard").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("createContentBtn").addEventListener("click", () => {
  const channel = document.getElementById("contentChannel").value;
  currentWorkspace().content.unshift(buildContent(channel));
  saveState();
  renderContent();
  showToast("Content draft created");
});

document.getElementById("generateReportBtn").addEventListener("click", () => {
  generateReport();
  switchView("reports");
});

document.getElementById("refreshReportBtn").addEventListener("click", generateReport);

document.getElementById("copyReportBtn").addEventListener("click", async () => {
  const text = document.getElementById("reportOutput").innerText;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Report copied to clipboard");
  } catch {
    showToast("Copy unavailable in this browser");
  }
});

document.getElementById("budgetRange").addEventListener("input", renderForecast);
document.getElementById("discountRange").addEventListener("input", renderForecast);

document.getElementById("openOnboardingBtn").addEventListener("click", openOnboarding);
document.getElementById("openOnboardingHeaderBtn").addEventListener("click", openOnboarding);
document.getElementById("closeOnboardingBtn").addEventListener("click", closeOnboarding);
document.getElementById("onboardingModal").addEventListener("click", (event) => {
  if (event.target.id === "onboardingModal") closeOnboarding();
});

document.getElementById("loadSampleBtn").addEventListener("click", () => {
  document.getElementById("companyNameInput").value = "Rivet Supply";
  document.getElementById("companyTypeInput").value = "D2C";
  document.getElementById("industryInput").value = "premium workwear";
  document.getElementById("revenueInput").value = "$126k";
  document.getElementById("goalInput").value = "Increase repeat purchases";
  document.getElementById("challengeInput").value = "low second purchase rate";
  document.querySelectorAll("input[name='connector']").forEach((input) => {
    input.checked = ["Website Analytics", "Ad Platform", "Email Marketing", "Customer Support"].includes(input.value);
  });
});

document.getElementById("companyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const connectors = Array.from(document.querySelectorAll("input[name='connector']:checked")).map((input) => input.value);
  createCustomWorkspace({
    name: document.getElementById("companyNameInput").value.trim(),
    type: document.getElementById("companyTypeInput").value,
    industry: document.getElementById("industryInput").value.trim(),
    revenue: document.getElementById("revenueInput").value.trim(),
    goal: document.getElementById("goalInput").value,
    challenge: document.getElementById("challengeInput").value.trim(),
    connectors,
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.getElementById("onboardingModal").classList.contains("open")) {
    closeOnboarding();
  }
});

renderAll();
