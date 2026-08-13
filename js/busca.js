/* Página de busca — filtros de fonte, período e tema sobre o mock local. */

const SOURCES = ["UOL", "CNN", "ESTADÃO", "WSJ", "NYT"];
const SOURCES_DEFAULT_ON = new Set(["UOL", "CNN", "ESTADÃO"]);
const PERIOD_OPTIONS = [
  { id: "24h", label: "24h", minutes: 24 * 60 },
  { id: "7d", label: "7 dias", minutes: 7 * 24 * 60 },
  { id: "30d", label: "30 dias", minutes: 30 * 24 * 60 },
];
const PAGE_SIZE = 5;

const state = {
  query: new URLSearchParams(window.location.search).get("q") || "",
  sources: new Set(SOURCES_DEFAULT_ON),
  period: "7d",
  themes: new Set(),
  sort: "relevancia",
  page: 1,
};

document.addEventListener("DOMContentLoaded", () => {
  renderSourceFilters();
  renderPeriodFilters();
  renderThemeFilters();

  document.querySelector("[data-sort-select]").addEventListener("change", (event) => {
    state.sort = event.target.value;
    state.page = 1;
    renderResults();
  });

  renderResults();
});

function renderSourceFilters() {
  const wrap = document.querySelector("[data-filter-sources]");
  wrap.innerHTML = SOURCES.map(
    (source) => `
      <label class="check-row">
        <input type="checkbox" data-source-checkbox value="${source}" ${
      state.sources.has(source) ? "checked" : ""
    } />
        ${source}
      </label>
    `
  ).join("");

  wrap.querySelectorAll("[data-source-checkbox]").forEach((box) => {
    box.addEventListener("change", () => {
      if (box.checked) state.sources.add(box.value);
      else state.sources.delete(box.value);
      state.page = 1;
      renderResults();
    });
  });
}

function renderPeriodFilters() {
  const wrap = document.querySelector("[data-filter-period]");
  wrap.innerHTML = PERIOD_OPTIONS.map(
    (opt) => `<button type="button" class="pill-option ${opt.id === state.period ? "selected" : ""}" data-period="${opt.id}">${opt.label}</button>`
  ).join("");

  wrap.querySelectorAll("[data-period]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.period = btn.dataset.period;
      state.page = 1;
      renderPeriodFilters();
      renderResults();
    });
  });
}

function renderThemeFilters() {
  const wrap = document.querySelector("[data-filter-themes]");
  wrap.innerHTML = NIFREP_THEMES.map(
    (theme) => `<button type="button" class="chip-toggle ${
      state.themes.has(theme.slug) ? "selected" : ""
    }" data-theme-filter="${theme.slug}">${theme.label}</button>`
  ).join("");

  wrap.querySelectorAll("[data-theme-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slug = btn.dataset.themeFilter;
      if (state.themes.has(slug)) state.themes.delete(slug);
      else state.themes.add(slug);
      state.page = 1;
      renderThemeFilters();
      renderResults();
    });
  });
}

function getFilteredResults() {
  const periodMinutes = PERIOD_OPTIONS.find((p) => p.id === state.period).minutes;
  const q = state.query.trim().toLowerCase();

  let results = NIFREP_NEWS.filter((item) => {
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.source.toLowerCase().includes(q) ||
      themeLabel(item.theme).toLowerCase().includes(q);
    const matchesSource = state.sources.has(item.source);
    const matchesPeriod = item.minutesAgo <= periodMinutes;
    const matchesTheme = state.themes.size === 0 || state.themes.has(item.theme);
    return matchesQuery && matchesSource && matchesPeriod && matchesTheme;
  });

  if (state.sort === "recentes") {
    results = results.sort((a, b) => a.minutesAgo - b.minutesAgo);
  }

  return results;
}

function highlight(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(${escaped})`, "ig"), "<mark>$1</mark>");
}

function renderResults() {
  const results = getFilteredResults();
  const heading = document.querySelector("[data-results-count]");
  const list = document.querySelector("[data-results-list]");
  const pagination = document.querySelector("[data-pagination]");

  heading.textContent = state.query
    ? `${results.length} resultado${results.length === 1 ? "" : "s"} para "${state.query}"`
    : `${results.length} resultado${results.length === 1 ? "" : "s"}`;

  if (results.length === 0) {
    list.innerHTML = `<div class="empty-state">Nenhum resultado com os filtros atuais.</div>`;
    pagination.innerHTML = "";
    return;
  }

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  state.page = Math.min(state.page, totalPages);
  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = results.slice(start, start + PAGE_SIZE);

  list.innerHTML = pageItems
    .map(
      (item) => `
      <article class="result-item">
        <div class="eyebrow">
          <span class="source-label">${item.source}</span>
          <span class="timestamp">há ${item.minutesAgo} minutos</span>
          <span class="tag">${themeLabel(item.theme)}</span>
        </div>
        <a href="#" class="title" data-toast="Leitura completa da notícia — recurso não incluído neste protótipo.">${highlight(
          item.title,
          state.query
        )}</a>
        <p class="snippet">${highlight(item.summary, state.query)}</p>
      </article>
    `
    )
    .join("");

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const pagination = document.querySelector("[data-pagination]");
  let buttons = "";
  for (let i = 1; i <= totalPages; i++) {
    buttons += `<button type="button" class="${i === state.page ? "active" : ""}" data-page-num="${i}">${i}</button>`;
  }
  if (state.page < totalPages) {
    buttons += `<button type="button" data-page-next>Próxima →</button>`;
  }
  pagination.innerHTML = buttons;

  pagination.querySelectorAll("[data-page-num]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.page = Number(btn.dataset.pageNum);
      renderResults();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  const nextBtn = pagination.querySelector("[data-page-next]");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      state.page += 1;
      renderResults();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
