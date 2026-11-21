(() => {
  if (!window.RESEARCH_ITEMS || !window.RESEARCH_THEMES) return;

  const home = document.querySelector("[data-page='home']");
  const researchPage = document.querySelector("[data-page='research']");

  const makeProgramme = (key) => {
    const theme = window.RESEARCH_THEMES[key];
    const count = window.RESEARCH_ITEMS.filter((item) => item.theme === key).length;
    const article = document.createElement("article");
    article.className = `programme-card programme-${key}`;
    article.innerHTML = `
      <div class="programme-meta"><span>${theme.number}</span><span>${count} works</span></div>
      <h3>${theme.title}</h3>
      <p>${theme.intro}</p>
      <a href="research.html?theme=${key}">Explore programme →</a>
    `;
    return article;
  };

  const makeSelected = (item) => {
    const article = document.createElement("article");
    article.className = "selected-paper";
    const pageHref = item.pdfHref ? item.pdfHref.replace(/\.pdf$/i, ".html") : "";
    article.innerHTML = `
      <div class="selected-meta"><span>${item.type}</span><span>${item.status}</span></div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <div class="paper-actions">
        <a href="${pageHref || `research.html#${item.id}`}">${pageHref ? "Paper page" : "View research note"} →</a>
        ${item.pdfHref ? `<a class="pdf-link" href="${item.pdfHref}" target="_blank" rel="noreferrer">${item.pdfLabel || "Download PDF"} ↗</a>` : ""}
      </div>
    `;
    return article;
  };

  if (home) {
    const programmeGrid = document.querySelector("#programme-grid");
    ["industry", "cities", "agrarian", "health"].forEach((key) => programmeGrid.append(makeProgramme(key)));
    const selected = document.querySelector("#selected-list");
    ["fdi-adjustment", "urban-density", "before-inheritance", "turkey-maternal"].forEach((id) => {
      selected.append(makeSelected(window.RESEARCH_ITEMS.find((item) => item.id === id)));
    });
  }

  if (researchPage) {
    const search = document.querySelector("#portfolio-search");
    const filters = document.querySelector("#portfolio-filters");
    const count = document.querySelector("#portfolio-count");
    const mount = document.querySelector("#portfolio-list");
    const labels = {
      all: "All",
      industry: "Industry & political economy",
      cities: "Cities & labour markets",
      agrarian: "Agrarian transformation",
      health: "Health systems",
      thesis: "Thesis"
    };
    const queryTheme = new URLSearchParams(window.location.search).get("theme");
    let activeTheme = labels[queryTheme] ? queryTheme : "all";

    Object.keys(labels).forEach((key) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = labels[key];
      button.classList.toggle("is-active", key === activeTheme);
      button.addEventListener("click", () => {
        activeTheme = key;
        filters.querySelectorAll("button").forEach((item) => item.classList.toggle("is-active", item === button));
        render();
      });
      filters.append(button);
    });

    const makePaper = (item, index) => {
      const article = document.createElement("article");
      article.className = "portfolio-paper";
      article.id = item.id;
      const pageHref = item.pdfHref ? item.pdfHref.replace(/\.pdf$/i, ".html") : "";
      article.innerHTML = `
        <div class="paper-index">${String(index + 1).padStart(2, "0")}</div>
        <div class="paper-body">
          <div class="selected-meta"><span>${item.type}</span><span>${item.status}</span></div>
          <h3>${item.title}</h3>
          ${item.authors ? `<p class="authors">${item.authors}</p>` : ""}
          <p>${item.description}</p>
          ${(item.href || item.pdfHref) ? `<div class="paper-actions">
            ${pageHref ? `<a href="${pageHref}">Paper page →</a>` : ""}
            ${item.pdfHref ? `<a class="pdf-link" href="${item.pdfHref}" target="_blank" rel="noreferrer">${item.pdfLabel || "Download PDF"} ↗</a>` : ""}
            ${item.href ? `<a href="${item.href}" target="_blank" rel="noreferrer">${item.linkLabel || "Open link"} ↗</a>` : ""}
          </div>` : ""}
        </div>
      `;
      return article;
    };

    function render() {
      const term = (search.value || "").trim().toLowerCase();
      const items = window.RESEARCH_ITEMS.filter((item) => {
        const theme = item.theme === "featured" ? "industry" : item.theme;
        const matchesTheme = activeTheme === "all" || activeTheme === theme;
        const text = [item.title, item.description, item.status, item.authors, item.type].filter(Boolean).join(" ").toLowerCase();
        return matchesTheme && (!term || text.includes(term));
      });

      mount.replaceChildren();
      const groupKeys = activeTheme === "all" ? ["featured", "industry", "cities", "agrarian", "health", "thesis"] : [activeTheme];
      let paperIndex = 0;
      groupKeys.forEach((key) => {
        const groupItems = items.filter((item) => item.theme === key || (key === "industry" && activeTheme !== "all" && item.theme === "featured"));
        if (!groupItems.length) return;
        const section = document.createElement("section");
        section.className = "portfolio-group";
        const title = key === "featured" ? "Featured paper" : key === "thesis" ? "Doctoral thesis" : window.RESEARCH_THEMES[key].title;
        const intro = key === "featured" ? "The comparative paper that anchors the portfolio." : key === "thesis" ? "The doctoral research programme from which several lines of work developed." : window.RESEARCH_THEMES[key].intro;
        section.innerHTML = `<header><p class="eyebrow">${key === "featured" || key === "thesis" ? "" : window.RESEARCH_THEMES[key].number}</p><h2>${title}</h2><p>${intro}</p></header>`;
        groupItems.forEach((item) => section.append(makePaper(item, paperIndex++)));
        mount.append(section);
      });
      count.textContent = `${items.length} of ${window.RESEARCH_ITEMS.length} works shown`;
    }

    search.addEventListener("input", render);
    render();
  }
})();

