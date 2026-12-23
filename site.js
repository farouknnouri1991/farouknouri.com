(() => {
  const mount = document.querySelector("#academic-list");
  if (!mount || !window.RESEARCH_ITEMS) return;

  const search = document.querySelector("#academic-search");
  const filters = document.querySelector("#academic-filters");
  const count = document.querySelector("#academic-count");
  const themeKeys = ["all", "industry", "cities", "agrarian", "health", "thesis"];
  let activeTheme = "all";

  const labels = {
    all: "All research",
    industry: "Industry & political economy",
    cities: "Cities & labour markets",
    agrarian: "Agrarian transformation",
    health: "Health systems",
    thesis: "Thesis"
  };

  themeKeys.forEach((key) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = labels[key];
    button.dataset.theme = key;
    if (key === "all") button.classList.add("is-active");
    button.addEventListener("click", () => {
      activeTheme = key;
      filters.querySelectorAll("button").forEach((item) => item.classList.toggle("is-active", item === button));
      render();
    });
    filters.append(button);
  });

  const paper = (item) => {
    const article = document.createElement("article");
    article.className = "academic-paper";
    article.id = item.id;
    const meta = [item.type, item.authors, item.status].filter(Boolean).join(" · ");
    const hrefAlreadyTargetsPage = item.href && /\.html(?:[?#].*)?$/i.test(item.href);
    const pageHref = item.pageHref || (!hrefAlreadyTargetsPage && item.pdfHref ? item.pdfHref.replace(/\.pdf$/i, ".html") : "");
    article.innerHTML = `
      <p class="paper-label">${meta}</p>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      ${(item.href || item.pdfHref) ? `<div class="paper-actions">
        ${pageHref ? `<a class="paper-link" href="${pageHref}">Paper page →</a>` : ""}
        ${item.pdfHref ? `<a class="paper-link pdf-link" href="${item.pdfHref}" target="_blank" rel="noreferrer">${item.pdfLabel || "Download PDF"} ↗</a>` : ""}
        ${item.href ? `<a class="paper-link" href="${item.href}" target="_blank" rel="noreferrer">${item.linkLabel || "Open link"} ↗</a>` : ""}
      </div>` : ""}
    `;
    return article;
  };

  function render() {
    const query = (search.value || "").trim().toLowerCase();
    const items = window.RESEARCH_ITEMS.filter((item) => {
      const theme = item.theme === "featured" ? "industry" : item.theme;
      const themeMatch = activeTheme === "all" || theme === activeTheme;
      const text = [item.title, item.description, item.status, item.authors, item.type].filter(Boolean).join(" ").toLowerCase();
      return themeMatch && (!query || text.includes(query));
    });

    mount.replaceChildren();
    const groups = activeTheme === "all" ? ["featured", "industry", "cities", "agrarian", "health", "thesis"] : [activeTheme];
    groups.forEach((key) => {
      const groupItems = items.filter((item) => item.theme === key || (key === "industry" && item.theme === "featured" && activeTheme !== "all"));
      if (!groupItems.length) return;
      const section = document.createElement("section");
      section.className = "research-group";
      const heading = document.createElement("div");
      heading.className = "group-heading";
      const groupTitle = key === "featured" ? "Featured paper" : key === "thesis" ? "Doctoral thesis" : window.RESEARCH_THEMES[key].title;
      const groupIntro = key === "featured" ? "The comparative paper that anchors the portfolio." : key === "thesis" ? "The doctoral research programme from which several lines of work developed." : window.RESEARCH_THEMES[key].intro;
      heading.innerHTML = `<h2>${groupTitle}</h2><p>${groupIntro}</p>`;
      section.append(heading, ...groupItems.map(paper));
      mount.append(section);
    });
    count.textContent = `${items.length} of ${window.RESEARCH_ITEMS.length} works shown`;
  }

  search.addEventListener("input", render);
  render();
})();

