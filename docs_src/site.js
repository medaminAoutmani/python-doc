const navTree = document.querySelector("#nav-tree");
const titleEl = document.querySelector("#page-title");
const summaryEl = document.querySelector("#page-summary");
const contentEl = document.querySelector("#page-content");
const kickerEl = document.querySelector("#page-kicker");
const breadcrumbsEl = document.querySelector("#breadcrumbs");
const pageNavEl = document.querySelector("#page-nav");
const tocEl = document.querySelector("#toc");
const searchInput = document.querySelector("#search-input");
const searchResults = document.querySelector("#search-results");
const sidebar = document.querySelector("#sidebar");

let pages = [];
let searchIndex = [];
let activePageId = "home";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function routeId() {
  const match = location.hash.match(/^#\/?([^?]+)/);
  return match ? decodeURIComponent(match[1]) : "home";
}

function renderNavigation() {
  const groups = new Map();
  for (const page of pages) {
    const group = page.group || "Guide";
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(page);
  }
  navTree.innerHTML = [...groups.entries()].map(([group, items]) => `
    <section class="nav-group">
      <div class="nav-group-title">${escapeHtml(group)}</div>
      ${items.map((page) => `<a class="nav-link" data-page="${escapeHtml(page.id)}" href="#/${encodeURIComponent(page.id)}">${escapeHtml(page.shortTitle || page.title)}</a>`).join("")}
    </section>`).join("");
}

function renderToc() {
  const headings = [...contentEl.querySelectorAll("h2, h3")];
  tocEl.innerHTML = headings.map((heading, index) => {
    if (!heading.id) heading.id = `section-${index + 1}`;
    return `<a class="level-${heading.tagName === "H3" ? "3" : "2"}" href="#/${encodeURIComponent(activePageId)}?section=${encodeURIComponent(heading.id)}">${escapeHtml(heading.textContent)}</a>`;
  }).join("");
  tocEl.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    sidebar.classList.remove("open");
  }));
}

function addCopyButtons() {
  contentEl.querySelectorAll("pre").forEach((pre) => {
    if (pre.querySelector(".copy-code")) return;
    const button = document.createElement("button");
    button.className = "copy-code";
    button.type = "button";
    button.textContent = "Copier";
    button.addEventListener("click", async () => {
      const code = pre.querySelector("code")?.textContent ?? pre.textContent;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copié";
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(pre.querySelector("code") || pre);
        selection?.removeAllRanges();
        selection?.addRange(range);
        button.textContent = "Code sélectionné · Ctrl+C";
      }
      window.setTimeout(() => { button.textContent = "Copier"; }, 1400);
    });
    pre.append(button);
  });
}

function highlightPython() {
  const keywords = new Set("and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield".split(" "));
  contentEl.querySelectorAll("pre code.language-python").forEach((code) => {
    const source = code.textContent;
    const tokenPattern = /(#.*$|\"\"\"[\s\S]*?\"\"\"|'''[\s\S]*?'''|\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;
    let result = "";
    let last = 0;
    for (const match of source.matchAll(tokenPattern)) {
      const token = match[0];
      const start = match.index;
      result += escapeHtml(source.slice(last, start));
      let klass = "";
      if (token.startsWith("#")) klass = "token-comment";
      else if (/^(?:\"|')/.test(token)) klass = "token-string";
      else if (/^\d/.test(token)) klass = "token-number";
      else if (keywords.has(token)) klass = "token-keyword";
      result += klass ? `<span class="${klass}">${escapeHtml(token)}</span>` : escapeHtml(token);
      last = start + token.length;
    }
    result += escapeHtml(source.slice(last));
    code.innerHTML = result;
  });
}

function renderPage(id, { scroll = true } = {}) {
  const page = pages.find((item) => item.id === id) || pages[0];
  if (!page) return;
  activePageId = page.id;
  titleEl.textContent = page.title;
  summaryEl.textContent = page.summary || "";
  kickerEl.textContent = page.kicker || page.group || "DATA SCIENCE EXAM GUIDE";
  document.title = `${page.title} · GUIDE D’EXAMEN EN SCIENCE DES DONNÉES`;
  contentEl.innerHTML = page.html;
  breadcrumbsEl.innerHTML = `<a href="#/home">Accueil</a><span class="sep">/</span><span>${escapeHtml(page.group || "Guide")}</span><span class="sep">/</span><strong>${escapeHtml(page.title)}</strong>`;

  const draft = document.querySelector("#draft-banner");
  if (page.status === "draft") {
    draft.hidden = false;
    draft.textContent = "Édition en développement : les exemples Python sont proposés pour réviser, mais leur vérification complète et le modèle de fiche de révision restent en cours. Consultez l’audit des exemples Python pour connaître l’état d’avancement.";
  } else {
    draft.hidden = true;
    draft.textContent = "";
  }

  navTree.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page.id);
    if (link.dataset.page === page.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const index = pages.findIndex((item) => item.id === page.id);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  pageNavEl.innerHTML = `${previous ? `<a href="#/${encodeURIComponent(previous.id)}"><small>Précédent</small>← ${escapeHtml(previous.title)}</a>` : "<span></span>"}${next ? `<a href="#/${encodeURIComponent(next.id)}"><small>Suivant</small>${escapeHtml(next.title)} →</a>` : "<span></span>"}`;
  addCopyButtons();
  highlightPython();
  renderToc();
  if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
  sidebar.classList.remove("open");
}

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function showSearchResults(query) {
  const q = normalize(query.trim());
  if (!q) { searchResults.hidden = true; searchResults.innerHTML = ""; return; }
  const matches = searchIndex.map((entry) => {
    const title = normalize(entry.title);
    const text = normalize(`${entry.summary} ${entry.text}`);
    const score = (title.includes(q) ? 5 : 0) + (text.includes(q) ? 2 : 0) + q.split(/\s+/).filter((word) => text.includes(word)).length;
    return { ...entry, score };
  }).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score).slice(0, 8);
  searchResults.hidden = false;
  searchResults.innerHTML = matches.length ? matches.map((entry) => `<a class="search-result" role="option" href="#/${encodeURIComponent(entry.id)}"><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(entry.summary || entry.text.slice(0, 150))}</small></a>`).join("") : `<div class="search-empty">Aucun sujet correspondant. Essayez un autre terme.</div>`;
}

function start() {
  try {
    pages = JSON.parse(document.querySelector("#guide-pages-data").textContent);
    searchIndex = JSON.parse(document.querySelector("#guide-search-data").textContent);
    renderNavigation();
    renderPage(routeId(), { scroll: false });
  } catch (error) {
    titleEl.textContent = "Impossible de charger le guide";
    summaryEl.textContent = String(error.message || error);
  }
}

document.querySelector("#theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try { localStorage.setItem("ds-guide-theme", theme); } catch { /* storage is optional */ }
});
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const open = sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
searchInput.addEventListener("input", () => showSearchResults(searchInput.value));
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { searchResults.hidden = true; searchInput.blur(); }
  if (event.key === "Enter") searchResults.querySelector("a")?.click();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".search-wrap")) searchResults.hidden = true;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault(); searchInput.focus();
  }
});
window.addEventListener("hashchange", () => {
  const id = routeId();
  renderPage(id);
  const section = new URLSearchParams(location.hash.split("?")[1] || "").get("section");
  if (section) document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
});
try {
  const saved = localStorage.getItem("ds-guide-theme");
  if (saved === "dark" || saved === "light") document.documentElement.dataset.theme = saved;
} catch { /* storage is optional */ }
start();
