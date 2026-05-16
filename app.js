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
  competitors: ["Competitor Monitor", "Track market moves and recommended counter-actions."],
  reports: ["Executive Reports", "Create board-ready weekly growth summaries."],
};

let activeBrand = localStorage.getItem("brandops-brand") || "nova";
let state = loadState();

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

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderBrandShell() {
  const brand = currentBrand();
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
              <span class="campaign-meta">${campaign.goal} · ${campaign.channel}</span>
            </div>
            <span class="status-pill ${campaign.status}">${campaign.status}</span>
          </div>
          <p>Owner: ${campaign.owner}. Expected impact: ${campaign.impact}.</p>
          <button data-launch="${index}">${campaign.status === "Live" ? "Mark reviewed" : "Launch campaign"}</button>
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
  return {
    channel,
    title: `${campaign} draft`,
    status: "Review",
    copy: `${brand.name} insight: customers are ready for a clearer next step. Use this ${channel.toLowerCase()} to ${firstAction} and move the audience from interest to action this week.`,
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
  renderCampaigns();
  renderContent();
  renderCustomers();
  renderCompetitors();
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

renderAll();
