(async function (ready, complete, fail, context) {
  const page = new URL(location.href);
  const normalize = (value) => value.normalize().trim().replace(/\s+/g, " ").toLowerCase();
  const phrase = page.searchParams.get("q");
  const expected = normalize("traf-demo-20261109");
  if (
    window !== window.top ||
    page.protocol !== "https:" ||
    page.port !== "" ||
    ![
      "google.ad", /* ...google ccTLD list... */
    ].includes(page.hostname.replace(/^www\./, "")) ||
    page.pathname !== "/search" ||
    !expected ||
    phrase === null ||
    normalize(phrase) !== expected
  ) {
    ready();
    return;
  }
  return await (async function (ready, complete, fail, context) {
    const mount = () => {
      if (document.getElementById("traf-demo-search-link")) return true;
      const results =
        document.querySelector("#rso") ??
        document.querySelector("#search") ??
        document.querySelector("#center_col") ??
        document.querySelector('main, [role="main"]');
      if (!results) return false;
      const block = document.createElement("aside");
      block.id = "traf-demo-search-link";
      block.dataset.deliveryCheck = "auto-20261109-eda73097";
      block.setAttribute("aria-label", "TRAF DEMO");
      block.style.cssText =
        "margin-block:0 16px;padding:12px 16px;border:1px solid currentColor;border-radius:8px";
      const link = document.createElement("a");
      link.href = "https://traf.cash/?demo=google-search";
      link.textContent = "TRAF · DEMO · AUTO";
      block.append(link);
      results.prepend(block);
      return true;
    };
    if (mount()) {
      ready();
      return;
    }
    await new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        if (!mount()) return;
        observer.disconnect();
        clearTimeout(timer);
        resolve();
      });
      const timer = setTimeout(() => {
        observer.disconnect();
        resolve();
      }, 8000);
      observer.observe(document, { childList: true, subtree: true });
    });
    ready();
  })(ready, complete, fail, context);
});
