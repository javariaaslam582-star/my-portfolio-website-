
const categories = [
  "All",
  "Data Analytics & ML",
  "DBMS & Software",
  "Mathematics",
  "Finance & Risk",
  "Streamlit Apps",
  "Programming",
  "Concepts"
];

let activeCategory = "All";

const grid = document.getElementById("projectGrid");
const search = document.getElementById("projectSearch");
const filters = document.getElementById("filterList");
const count = document.getElementById("resultCount");
const dialog = document.getElementById("projectDialog");
const dialogContent = document.getElementById("dialogContent");

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function makeFilters() {
  filters.innerHTML = categories.map(c =>
    `<button class="filter-btn ${c === activeCategory ? "active" : ""}"
    data-category="${safeText(c)}">${safeText(c)}</button>`
  ).join("");

  filters.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      makeFilters();
      renderProjects();
    });
  });
}

function renderProjects() {
  const q = search.value.trim().toLowerCase();

  const list = window.PORTFOLIO_PROJECTS.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    [p.title, p.summary, p.category, p.status, ...p.tech]
      .join(" ").toLowerCase().includes(q)
  );

  count.textContent =
    `${list.length} of ${window.PORTFOLIO_PROJECTS.length} projects`;

  grid.innerHTML = list.map(p => `
    <article class="project-card" tabindex="0"
      role="button" data-id="${safeText(p.id)}">
      <div class="card-top">
        <span class="category-tag">${safeText(p.category)}</span>
        <span class="status-tag">${safeText(p.status)}</span>
      </div>
      <h3>${safeText(p.title)}</h3>
      <p>${safeText(p.summary)}</p>
      <div class="tech-list">
        ${p.tech.slice(0, 4).map(t =>
          `<span>${safeText(t)}</span>`).join("")}
      </div>
      <div class="card-bottom">
        <span>VIEW PROJECT DETAILS</span>
        <span>↗</span>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => openProject(card.dataset.id));

    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProject(card.dataset.id);
      }
    });
  });

  document.getElementById("emptyState").hidden = list.length !== 0;
}

function openProject(id) {
  const p = window.PORTFOLIO_PROJECTS.find(x => x.id === id);
  if (!p) return;

  dialogContent.innerHTML = `
    <div class="dialog-content">
      <p class="eyebrow">${safeText(p.category)} / PROJECT DETAIL</p>
      <span class="status-tag">${safeText(p.status)}</span>
      <h2>${safeText(p.title)}</h2>
      <p>${safeText(p.summary)}</p>

      <h3>Problem / Context</h3>
      <p>${safeText(p.problem)}</p>

      <h3>Approach / Method</h3>
      <p>${safeText(p.method)}</p>

      <h3>Result / Status</h3>
      <p>${safeText(p.result)}</p>

      <h3>Technologies & Topics</h3>
      <div class="tech-list">
        ${p.tech.map(t => `<span>${safeText(t)}</span>`).join("")}
      </div>

      <div class="dialog-links">
        ${p.links.length
          ? p.links.map(l =>
            `<a href="${safeText(l.url)}" target="_blank"
            rel="noopener noreferrer">${safeText(l.label)} ↗</a>`
          ).join("")
          : "<span class='muted'>No public demo or repository link supplied.</span>"
        }
      </div>
    </div>
  `;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function renderPlanned() {
  document.getElementById("plannedGrid").innerHTML =
    window.PLANNED_CONCEPTS.map(p => `
      <article class="planned-card">
        <span class="category-tag">${safeText(p.status)}</span>
        <h3>${safeText(p.title)}</h3>
        <p>${safeText(p.summary)}</p>
      </article>
    `).join("");
}

search.addEventListener("input", renderProjects);

document.getElementById("dialogClose").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", e => {
  if (e.target === dialog) dialog.close();
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.documentElement.classList.toggle("light");

  localStorage.setItem(
    "ja-theme",
    document.documentElement.classList.contains("light")
      ? "light" : "dark"
  );
});

if (localStorage.getItem("ja-theme") === "light") {
  document.documentElement.classList.add("light");
}

const menu = document.getElementById("mainNav");
const toggle = document.getElementById("menuToggle");

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

menu.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

makeFilters();
renderProjects();
renderPlanned();
