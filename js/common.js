/* Comportamento compartilhado entre as páginas: busca do cabeçalho,
   destaque do item ativo no menu e preenchimento de data/hora. */

document.addEventListener("DOMContentLoaded", () => {
  const dateEl = document.querySelector("[data-header-date]");
  if (dateEl) dateEl.textContent = `${NIFREP_DATE} · ${NIFREP_TIME}`;

  const params = new URLSearchParams(window.location.search);
  const searchForm = document.querySelector("[data-search-form]");
  const searchInput = document.querySelector("[data-search-input]");

  if (searchInput && params.get("q")) {
    searchInput.value = params.get("q");
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const q = searchInput.value.trim();
      if (!q) return;
      window.location.href = `busca.html?q=${encodeURIComponent(q)}`;
    });
  }

  const currentPage = document.body.dataset.page;
  if (currentPage) {
    document.querySelectorAll(`.nav-list a[data-page="${currentPage}"]`).forEach((link) => {
      link.classList.add("active");
    });
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-toast]");
    if (!trigger) return;
    if (trigger.tagName === "A") event.preventDefault();
    showToast(trigger.dataset.toast);
  });
});

function showToast(message) {
  let toast = document.querySelector(".nifrep-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "nifrep-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("visible"), 2600);
}
