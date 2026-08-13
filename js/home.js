/* Home — manchete, últimas notícias, resumo do dia, trend topics e mais lidas. */

document.addEventListener("DOMContentLoaded", () => {
  const all = latestNews();
  const hero = all[0];
  const initial = all.slice(1, 6);
  const rest = all.slice(6);
  const preSelected = new Set([initial[0].id, initial[1].id]);

  renderHero(hero);
  renderTrendTopics();
  renderMostRead();

  const list = document.querySelector("[data-news-list]");
  renderNewsItems(list, initial, preSelected);

  const loadMoreBtn = document.querySelector("[data-load-more]");
  if (rest.length === 0) {
    loadMoreBtn.remove();
  } else {
    loadMoreBtn.addEventListener("click", () => {
      renderNewsItems(list, rest, new Set());
      loadMoreBtn.remove();
    });
  }

  updateResumo();
  list.addEventListener("change", (event) => {
    if (event.target.matches(".news-check")) updateResumo();
  });

  document.querySelector("[data-generate-resumo]").addEventListener("click", () => {
    updateResumo({ generate: true });
  });
});

function renderHero(item) {
  document.querySelector("[data-hero-source]").textContent = item.source;
  document.querySelector("[data-hero-theme]").textContent = themeLabel(item.theme);
  document.querySelector("[data-hero-ago]").textContent = `há ${item.minutesAgo} minutos`;
  document.querySelector("[data-hero-title]").textContent = item.title;
  document.querySelector("[data-hero-summary]").textContent = item.summary;
}

function renderNewsItems(list, items, preSelected) {
  items.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <input type="checkbox" class="news-check" data-news-id="${item.id}" ${
      preSelected.has(item.id) ? "checked" : ""
    } aria-label="Selecionar para o resumo do dia" />
      <span class="news-time">${item.time}</span>
      <div class="news-main">
        <a href="#" class="title" data-toast="Leitura completa da notícia — recurso não incluído neste protótipo.">${item.title}</a>
        <p class="summary">${item.summary}</p>
        <div class="foot">
          <span class="source-label">${item.source}</span>
        </div>
      </div>
      <span class="news-theme">${themeLabel(item.theme)}</span>
    `;
    list.appendChild(li);
  });
}

function updateResumo(options) {
  const generate = options && options.generate;
  const checked = Array.from(document.querySelectorAll(".news-check:checked"));
  const count = checked.length;
  document.querySelector("[data-generate-resumo]").textContent = `GERAR RESUMO · ${count} SELECIONADA${
    count === 1 ? "" : "S"
  }`;

  if (!generate) return;

  const bulletsEl = document.querySelector("[data-resumo-bullets]");
  const citedEl = document.querySelector("[data-resumo-cited]");

  if (count === 0) {
    bulletsEl.innerHTML = `<li class="empty">Selecione notícias na lista para gerar o resumo do dia.</li>`;
    citedEl.textContent = "";
    return;
  }

  const items = checked.map((box) => newsById(box.dataset.newsId));
  bulletsEl.innerHTML = items.map((item) => `<li>${item.title}</li>`).join("");
  const sources = [...new Set(items.map((item) => item.source))];
  citedEl.textContent = `Fontes citadas: ${sources.join(", ")}`;
}

function renderTrendTopics() {
  const list = document.querySelector("[data-trend-list]");
  list.innerHTML = NIFREP_TREND_TOPICS.map(
    (topic, index) => `
      <li>
        <span class="rank-num">${index + 1}</span>
        <div>
          <div class="rank-title">${topic.label}</div>
          <div class="rank-meta">${topic.meta}</div>
        </div>
      </li>
    `
  ).join("");
}

function renderMostRead() {
  const list = document.querySelector("[data-mostread-list]");
  const top = mostReadNews(3);
  list.innerHTML = top
    .map(
      (item, index) => `
      <li>
        <span class="rank-num">${index + 1}</span>
        <div class="rank-title">${item.title}</div>
      </li>
    `
    )
    .join("");
}
