/* Página de tema — destaque, subtemas e lista cronológica de um editoria. */

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const slug = NIFREP_THEMES.some((t) => t.slug === params.get("tema"))
    ? params.get("tema")
    : NIFREP_THEMES[0].slug;

  const navLink = document.querySelector(`.nav-list a[data-theme="${slug}"]`);
  if (navLink) navLink.classList.add("active");

  document.querySelector("[data-tema-title]").textContent = themeLabel(slug);
  document.querySelector(
    "[data-tema-desc]"
  ).textContent = `Cobertura de ${themeLabel(slug)} com as fontes acompanhadas pela Nifrep.`;

  const subthemes = NIFREP_SUBTHEMES[slug] || [];
  let activeSub = "Todas";

  function renderPills() {
    const wrap = document.querySelector("[data-tema-pills]");
    const options = ["Todas", ...subthemes];
    wrap.innerHTML =
      options
        .map(
          (opt) =>
            `<button type="button" class="tema-pill ${opt === activeSub ? "selected" : ""}" data-sub="${opt}">${opt}</button>`
        )
        .join("") +
      `<button type="button" class="tema-pill follow" data-toast="Recurso não incluído neste protótipo.">SEGUIR TEMA</button>`;

    wrap.querySelectorAll("[data-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSub = btn.dataset.sub;
        renderPills();
        renderList();
      });
    });
  }

  function itemsForTheme() {
    let items = newsByTheme(slug);
    if (activeSub !== "Todas") {
      items = items.filter((item) => item.subtheme === activeSub);
    }
    return items;
  }

  function renderDestaque() {
    const items = itemsForTheme();
    const destaqueWrap = document.querySelector("[data-tema-destaque-wrap]");
    if (items.length === 0) {
      destaqueWrap.style.display = "none";
      return;
    }
    destaqueWrap.style.display = "";
    const destaque = items[0];
    document.querySelector("[data-destaque-source]").textContent = destaque.source;
    document.querySelector("[data-destaque-ago]").textContent = `há ${destaque.minutesAgo} minutos`;
    document.querySelector("[data-destaque-title]").textContent = destaque.title;
    document.querySelector("[data-destaque-summary]").textContent = destaque.summary;
  }

  function renderList() {
    const items = itemsForTheme();
    renderDestaque();
    const rest = items.slice(1);
    const list = document.querySelector("[data-tema-list]");

    if (rest.length === 0) {
      list.innerHTML = `<li><div class="empty-state">Nenhuma outra notícia neste recorte.</div></li>`;
      return;
    }

    list.innerHTML = rest
      .map(
        (item) => `
        <li>
          <span class="news-time">${item.time}</span>
          <div class="news-main">
            <a href="#" class="title" data-toast="Leitura completa da notícia — recurso não incluído neste protótipo.">${item.title}</a>
            <div class="foot">
              <span class="source-label">${item.source}</span>
            </div>
          </div>
        </li>
      `
      )
      .join("");
  }

  function renderMostRead() {
    const list = document.querySelector("[data-tema-mostread]");
    const top = [...newsByTheme(slug)].sort((a, b) => b.reads - a.reads).slice(0, 3);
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

  renderPills();
  renderList();
  renderMostRead();
});
