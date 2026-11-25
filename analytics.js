(() => {
  const publicHosts = new Set(["farouknouri.com", "www.farouknouri.com"]);
  if (!publicHosts.has(window.location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", "G-ZQKC8XQ8N6");

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-ZQKC8XQ8N6";
  document.head.append(script);
})();
