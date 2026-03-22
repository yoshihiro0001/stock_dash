const dataset = {
  market: {
    totalJapanMarketTrillion: 14.2,
    listedRevenueTrillion: 2.1
  },
  companies: [
    {
      name: "Aegis Secure",
      ticker: "AGS",
      theme: "サイバーセキュリティ",
      marketCapBn: 1260,
      per: 32.1,
      perAvg: 24.5,
      profitMargin: 19.2,
      policyRevenueRatio: 34,
      budgetYoY: 18,
      sgaGrowthYoY: 6.2,
      salesGrowthYoY: 15.4,
      industryKpiName: "MSS売上",
      industryKpiValue: "前年比 +22%",
      daysToEarnings: 5,
      narrative: "国内シェアNo.1のWAF"
    },
    {
      name: "Cloud Fort",
      ticker: "CLF",
      theme: "クラウド防衛",
      marketCapBn: 810,
      per: 27.5,
      perAvg: 28.4,
      profitMargin: 14.1,
      policyRevenueRatio: 12,
      budgetYoY: 8,
      sgaGrowthYoY: 9.6,
      salesGrowthYoY: 10.2,
      industryKpiName: "SOC契約数",
      industryKpiValue: "前四半期 +11%",
      daysToEarnings: 16,
      narrative: "クラウド監視に強い準大手"
    },
    {
      name: "Quantum Grid",
      ticker: "QGD",
      theme: "防衛テック",
      marketCapBn: 540,
      per: 18.6,
      perAvg: 22.2,
      profitMargin: 11.3,
      policyRevenueRatio: 41,
      budgetYoY: 23,
      sgaGrowthYoY: 4.1,
      salesGrowthYoY: 12.8,
      industryKpiName: "衛星監視案件",
      industryKpiValue: "年間受注 +19%",
      daysToEarnings: 9,
      narrative: "衛星解析×防衛案件に特化"
    },
    {
      name: "Neo Med Guard",
      ticker: "NMG",
      theme: "医療セキュリティ",
      marketCapBn: 380,
      per: 35.2,
      perAvg: 21.7,
      profitMargin: 8.8,
      policyRevenueRatio: 27,
      budgetYoY: 14,
      sgaGrowthYoY: 13.4,
      salesGrowthYoY: 9.9,
      industryKpiName: "病院導入数",
      industryKpiValue: "月次 +7%",
      daysToEarnings: 28,
      narrative: "病院向けゼロトラストSaaS"
    },
    {
      name: "Urban Link AI",
      ticker: "ULA",
      theme: "スマートシティ",
      marketCapBn: 460,
      per: 21.9,
      perAvg: 19.2,
      profitMargin: 16.7,
      policyRevenueRatio: 38,
      budgetYoY: 20,
      sgaGrowthYoY: 6.8,
      salesGrowthYoY: 13.1,
      industryKpiName: "交通最適化契約",
      industryKpiValue: "自治体 42件",
      daysToEarnings: 11,
      narrative: "都市インフラ最適化AI"
    },
    {
      name: "Trust Node",
      ticker: "TRN",
      theme: "サイバーセキュリティ",
      marketCapBn: 290,
      per: 14.7,
      perAvg: 20.1,
      profitMargin: 12.4,
      policyRevenueRatio: 19,
      budgetYoY: 10,
      sgaGrowthYoY: 3.9,
      salesGrowthYoY: 11.5,
      industryKpiName: "脅威検知精度",
      industryKpiValue: "99.1%",
      daysToEarnings: 6,
      narrative: "中堅企業向けEDR特化"
    }
  ]
};

const themeColors = {
  サイバーセキュリティ: "#fb7185",
  クラウド防衛: "#22d3ee",
  防衛テック: "#c084fc",
  医療セキュリティ: "#34d399",
  スマートシティ: "#60a5fa"
};

const hotThemes = new Set(["サイバーセキュリティ", "防衛テック"]);
const state = {
  selectedTheme: "ALL",
  sort: "marketCap"
};

const refs = {
  themeFilters: document.getElementById("themeFilters"),
  sortSelect: document.getElementById("sortSelect"),
  bubbleField: document.getElementById("bubbleField"),
  heatmapGrid: document.getElementById("heatmapGrid"),
  financeGrid: document.getElementById("financeGrid"),
  companyTable: document.getElementById("companyTable"),
  gaugeInner: document.getElementById("gaugeInner"),
  shareInsight: document.getElementById("shareInsight"),
  totalMarketValue: document.getElementById("totalMarketValue"),
  listedRevenueValue: document.getElementById("listedRevenueValue"),
  heatScore: document.getElementById("heatScore"),
  perAlertCount: document.getElementById("perAlertCount"),
  earningsSoonCount: document.getElementById("earningsSoonCount")
};

function init() {
  mountThemeFilters();
  refs.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });
  render();
}

function mountThemeFilters() {
  const themes = ["ALL", ...new Set(dataset.companies.map((c) => c.theme))];
  refs.themeFilters.innerHTML = "";
  themes.forEach((theme) => {
    const button = document.createElement("button");
    button.className = `chip ${theme === state.selectedTheme ? "active" : ""}`;
    button.textContent = theme === "ALL" ? "すべて" : theme;
    button.addEventListener("click", () => {
      state.selectedTheme = theme;
      mountThemeFilters();
      render();
    });
    refs.themeFilters.appendChild(button);
  });
}

function filteredCompanies() {
  const source =
    state.selectedTheme === "ALL"
      ? dataset.companies
      : dataset.companies.filter((company) => company.theme === state.selectedTheme);

  return [...source].sort((a, b) => {
    if (state.sort === "perGap") {
      return perGapMagnitude(b) - perGapMagnitude(a);
    }
    if (state.sort === "earnings") {
      return a.daysToEarnings - b.daysToEarnings;
    }
    return b.marketCapBn - a.marketCapBn;
  });
}

function perGapMagnitude(company) {
  return Math.abs(((company.per - company.perAvg) / company.perAvg) * 100);
}

function render() {
  const companies = filteredCompanies();
  renderHero(companies);
  renderGauge(companies);
  renderBubbles(companies);
  renderHeatmap(companies);
  renderFinance(companies);
  renderCompanyRows(companies);
}

function renderHero(companies) {
  const heat =
    companies.reduce((sum, company) => sum + (hotThemes.has(company.theme) ? 1 : 0), 0) /
    Math.max(companies.length, 1);
  const heatScore = Math.round(heat * 100);

  const alerts = companies.filter((company) => perGapMagnitude(company) >= 30).length;
  const earningsSoon = companies.filter((company) => company.daysToEarnings <= 7).length;

  refs.heatScore.textContent = `${heatScore} / 100`;
  refs.perAlertCount.textContent = `${alerts} 件`;
  refs.earningsSoonCount.textContent = `${earningsSoon} 件`;
}

function renderGauge(companies) {
  const listedRevenue = companies.reduce((sum, company) => sum + company.marketCapBn * 0.08, 0) / 1000;
  const ratio = Math.min((listedRevenue / dataset.market.totalJapanMarketTrillion) * 100, 100);

  refs.gaugeInner.style.width = `${ratio.toFixed(1)}%`;
  refs.totalMarketValue.textContent = `${dataset.market.totalJapanMarketTrillion.toFixed(1)}兆円`;
  refs.listedRevenueValue.textContent = `${listedRevenue.toFixed(2)}兆円`;

  const insightClass = ratio < 22 ? "" : "safe";
  refs.shareInsight.className = `insight ${insightClass}`.trim();
  refs.shareInsight.innerHTML =
    ratio < 22
      ? "<strong>アラート:</strong> 未上場・外資優勢セクターの可能性が高く、シェア獲得余地が大きい状態です。"
      : "<strong>正常:</strong> 上場企業の取り込みが進行中。勝者総取りより、シェア再配分フェーズです。";
}

function renderBubbles(companies) {
  refs.bubbleField.innerHTML = "";
  if (!companies.length) return;

  const perMax = Math.max(...companies.map((c) => c.per));
  const perMin = Math.min(...companies.map((c) => c.per));
  const marginMax = Math.max(...companies.map((c) => c.profitMargin));
  const marginMin = Math.min(...companies.map((c) => c.profitMargin));
  const capMax = Math.max(...companies.map((c) => c.marketCapBn));

  companies.forEach((company, index) => {
    const bubble = document.createElement("div");
    const x = normalize(company.per, perMin, perMax, 8, 88);
    const y = normalize(company.profitMargin, marginMin, marginMax, 12, 82);
    const size = normalize(company.marketCapBn, 120, capMax, 48, 110);
    const color = themeColors[company.theme] || "#60a5fa";
    const perGap = ((company.per - company.perAvg) / company.perAvg) * 100;

    bubble.className = `bubble ${hotThemes.has(company.theme) ? "hot-theme" : ""}`;
    bubble.style.left = `calc(${x}% - ${size / 2}px)`;
    bubble.style.top = `calc(${100 - y}% - ${size / 2}px)`;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.background = `radial-gradient(circle at 30% 25%, ${color}, rgba(5, 10, 21, 0.86))`;
    bubble.style.animation = `floatIn 520ms ease ${index * 50}ms both`;

    bubble.innerHTML = `
      <div>
        <strong>${company.ticker}</strong><br />
        PER ${company.per.toFixed(1)}<br />
        <span>${perGap > 0 ? "+" : ""}${perGap.toFixed(0)}%</span>
      </div>
    `;
    bubble.title = `${company.name} / 時価総額 ${company.marketCapBn}億円`;
    refs.bubbleField.appendChild(bubble);
  });
}

function renderHeatmap(companies) {
  refs.heatmapGrid.innerHTML = "";
  companies
    .slice()
    .sort((a, b) => b.policyRevenueRatio - a.policyRevenueRatio)
    .forEach((company) => {
      const div = document.createElement("div");
      div.className = "heat-card";
      div.style.setProperty("--policy-ratio", `${company.policyRevenueRatio}%`);
      const trendClass = company.budgetYoY >= 0 ? "up" : "down";
      const trendSign = company.budgetYoY >= 0 ? "+" : "";
      if (hotThemes.has(company.theme)) {
        div.classList.add("glow-card");
      }
      div.innerHTML = `
        <div class="heat-top">
          <strong>${company.name}</strong>
          <span class="trend ${trendClass}">${trendSign}${company.budgetYoY}% YoY</span>
        </div>
        <div class="heat-sub">
          官公庁売上比率 ${company.policyRevenueRatio}% / テーマ: ${company.theme}
        </div>
      `;
      refs.heatmapGrid.appendChild(div);
    });
}

function renderFinance(companies) {
  refs.financeGrid.innerHTML = "";
  companies.forEach((company) => {
    const sgaHealthy = company.sgaGrowthYoY <= company.salesGrowthYoY;
    const perGap = ((company.per - company.perAvg) / company.perAvg) * 100;
    const perAlert = Math.abs(perGap) >= 30;
    const earningsProgress = Math.min(100, Math.max(0, 100 - (company.daysToEarnings / 45) * 100));

    const card = document.createElement("article");
    card.className = "finance-card";
    card.innerHTML = `
      <h3>${company.name}</h3>
      <span class="badge ${sgaHealthy ? "good" : "warn"}">
        販管費規律 ${sgaHealthy ? "良好" : "要注意"}
      </span>
      <span class="badge ${perAlert ? "alert" : "good"}">
        PER乖離 ${perGap > 0 ? "+" : ""}${perGap.toFixed(0)}%
      </span>
      <p class="muted">KPI: ${company.industryKpiName} / ${company.industryKpiValue}</p>
      <p class="muted">
        売上成長 ${company.salesGrowthYoY.toFixed(1)}% / 販管費増減 ${company.sgaGrowthYoY.toFixed(1)}%
      </p>
      <p class="muted">決算まで ${company.daysToEarnings} 日</p>
      <div class="progress"><div class="progress-bar" style="width:${earningsProgress.toFixed(1)}%"></div></div>
    `;
    refs.financeGrid.appendChild(card);
  });
}

function renderCompanyRows(companies) {
  refs.companyTable.innerHTML = "";
  companies.forEach((company) => {
    const perGap = ((company.per - company.perAvg) / company.perAvg) * 100;
    const perLabel = Math.abs(perGap) >= 30 ? "期待値乖離アラート" : "PER安定域";
    const row = document.createElement("div");
    row.className = "company-row";
    row.innerHTML = `
      <div>
        <div class="company-name">${company.name}</div>
        <div class="muted">
          <span class="theme-dot" style="background:${themeColors[company.theme] || "#60a5fa"}"></span>
          ${company.theme}
        </div>
      </div>
      <div><strong>${company.marketCapBn}億円</strong><div class="muted">時価総額</div></div>
      <div><strong>${company.per.toFixed(1)}</strong><div class="muted">PER</div></div>
      <div><strong>${company.daysToEarnings}日</strong><div class="muted">決算まで</div></div>
      <div>
        <div class="narrative">${company.narrative}</div>
        <div class="muted">${perLabel} (${perGap > 0 ? "+" : ""}${perGap.toFixed(1)}%)</div>
      </div>
    `;
    refs.companyTable.appendChild(row);
  });
}

function normalize(value, min, max, toMin, toMax) {
  if (max === min) return (toMin + toMax) / 2;
  return ((value - min) / (max - min)) * (toMax - toMin) + toMin;
}

init();
