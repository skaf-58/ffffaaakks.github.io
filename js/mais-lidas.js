/* Mais lidas — ranking por período, com filtro opcional de fonte e tema. */

const RANKING_PERIODS = [
  { id: "24h", label: "24 horas" },
  { id: "7d", label: "7 dias" },
  { id: "30d", label: "30 dias" },
];

const rankState = {
  period: "24h",
  source: "todas",
  theme: "todos",
};

document.addEventListener("DOMContentLoaded", () => {
  renderPeriodTabs();
  renderSourceSelect();
  renderThemeSelect();
  renderTable();
});

function renderPeriodTabs() {
  const wrap = document.querySelector("[data-period-tabs]");
  wrap.innerHTML = RANKING_PERIODS.map(
    (p) => `<button type="button" class="${p.id === rankState.period ? "active" : ""}" data-period="${p.id}">${p.label}</button>`
  ).join("");

  wrap.querySelectorAll("[data-period]").forEach((btn) => {
    btn.addEventListener("click", () => {
      rankState.period = btn.dataset.period;
      renderPeriodTabs();
      renderTable();
    });
  });
}

function renderSourceSelect() {
  const sources = [...new Set(NIFREP_NEWS.map((n) => n.source))];
  const select = document.querySelector("[data-source-select]");
  select.innerHTML =
    `<option value="todas">Todas as fontes</option>` +
    sources.map((s) => `<option value="${s}">${s}</option>`).join("");
  select.addEventListener("change", () => {
    rankState.source = select.value;
    renderTable();
  });
}

function renderThemeSelect() {
  const select = document.querySelector("[data-theme-select]");
  select.innerHTML =
    `<option value="todos">Todos os temas</option>` +
    NIFREP_THEMES.map((t) => `<option value="${t.slug}">${t.label}</option>`).join("");
  select.addEventListener("change", () => {
    rankState.theme = select.value;
    renderTable();
  });
}

function renderTable() {
  let items = rankingByPeriod(rankState.period);

  if (rankState.source !== "todas") {
    items = items.filter((item) => item.source === rankState.source);
  }
  if (rankState.theme !== "todos") {
    items = items.filter((item) => item.theme === rankState.theme);
  }

  const body = document.querySelector("[data-ranking-body]");

  if (items.length === 0) {
    body.innerHTML = `<tr><td colspan="5"><div class="empty-state">Nenhuma notícia com os filtros atuais.</div></td></tr>`;
    return;
  }

  const maxReads = readsForPeriod(items[0], rankState.period);

  body.innerHTML = items
    .map((item, index) => {
      const reads = readsForPeriod(item, rankState.period);
      const pct = Math.max(6, Math.round((reads / maxReads) * 100));
      return `
        <tr>
          <td class="rank">${index + 1}</td>
          <td class="news-title">${item.title}</td>
          <td class="source-label">${item.source}</td>
          <td class="timestamp">${themeLabel(item.theme)}</td>
          <td>
            <div class="read-bar-wrap">
              <div class="read-bar-track"><div class="read-bar-fill" style="width:${pct}%"></div></div>
              <span class="read-count">${reads.toLocaleString("pt-BR")}</span>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}
