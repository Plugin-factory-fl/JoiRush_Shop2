(function () {
  const page = document.body.dataset.page || "";
  const products = (window.JOIRUSH && window.JOIRUSH.products) || [];
  const shop = (window.JOIRUSH && window.JOIRUSH.shop) || "https://www.etsy.com/shop/JOIRUSH";

  const navItems = [
    { href: "index.html", id: "home", label: "Home" },
    { href: "catalogue.html", id: "catalogue", label: "Catalogue" },
    { href: "wall-art.html", id: "wall-art", label: "Wall Art" },
    { href: "jewelry.html", id: "jewelry", label: "Jewelry" },
    { href: "custom.html", id: "custom", label: "Custom" },
    { href: "about.html", id: "about", label: "Studio" }
  ];

  function tickerHtml() {
    const bits = [
      "Handmade in Orlando, Florida",
      "Free U.S. shipping",
      "5.0 stars · 31 reviews",
      "80 sales",
      "On Etsy since 2021",
      "Zero calories",
      "Wood · clay · acrylic",
      "Returns not accepted — made to order"
    ];
    const line = bits.map((b) => `<span>${b}</span>`).join("");
    return `<div class="ticker" aria-hidden="true"><div class="ticker__track">${line}${line}</div></div>`;
  }

  function headerHtml() {
    const links = navItems
      .map(
        (item) =>
          `<a class="${page === item.id ? "is-active" : ""}" href="${item.href}">${item.label}</a>`
      )
      .join("");

    return `
      ${tickerHtml()}
      <header class="site-header">
        <a class="brand" href="index.html" aria-label="JOIRUSH home">
          <span class="brand__mark">JR</span>
          <span>
            <span class="brand__word">JOI<span>/</span>RUSH</span>
            <span class="brand__meta">Studio · Orlando</span>
          </span>
        </a>
        <nav class="nav-desktop" aria-label="Primary">${links}</nav>
        <div class="header-actions">
          <a class="btn btn-lime" href="${shop}" target="_blank" rel="noopener">Shop Etsy</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-panel" aria-label="Open menu">
            <span></span><span></span>
          </button>
        </div>
      </header>
      <div class="menu-panel" id="menu-panel">
        <div class="menu-top">
          <span class="kicker">Menu</span>
          <button class="btn btn-ghost menu-close" type="button">Close</button>
        </div>
        <nav aria-label="Mobile">${navItems
          .map(
            (item, i) =>
              `<a href="${item.href}"><span>0${i + 1}</span> ${item.label}</a>`
          )
          .join("")}</nav>
        <a class="btn btn-lime" href="${shop}" target="_blank" rel="noopener">Open Etsy shop</a>
      </div>
    `;
  }

  function footerHtml() {
    return `
      <footer class="site-footer">
        <div class="foot-grid">
          <div>
            <div class="foot-brand">JOI/RUSH</div>
            <p class="lede" style="margin-top:0.8rem">Dessert as décor. Jumbo cookie sculptures and Y2K jewelry by Erynn in Orlando. Hang the snack.</p>
          </div>
          <div class="foot-cols">
            <div>
              <h3>Index</h3>
              <a href="catalogue.html">Catalogue</a>
              <a href="wall-art.html">Cookie wall art</a>
              <a href="jewelry.html">Y2K jewelry</a>
              <a href="custom.html">Custom orders</a>
            </div>
            <div>
              <h3>Visit</h3>
              <a href="about.html">The studio</a>
              <a href="${shop}" target="_blank" rel="noopener">Etsy shop</a>
              <a href="https://www.instagram.com/joirushshop" target="_blank" rel="noopener">@joirushshop</a>
              <a href="https://www.instagram.com/shopcustomebaby" target="_blank" rel="noopener">@shopcustomebaby</a>
            </div>
          </div>
        </div>
        <p class="legal">Handmade everything · Ships from Florida · JOIRUSH © 2026 · Alternate lookbook for JoiRush</p>
      </footer>
    `;
  }

  const mountNav = document.getElementById("site-nav");
  const mountFoot = document.getElementById("site-footer");
  if (mountNav) mountNav.innerHTML = headerHtml();
  if (mountFoot) mountFoot.innerHTML = footerHtml();

  const panel = document.getElementById("menu-panel");
  const toggle = document.querySelector(".menu-toggle");
  const closeBtn = document.querySelector(".menu-close");
  function setMenu(open) {
    if (!panel || !toggle) return;
    panel.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle?.addEventListener("click", () => setMenu(true));
  closeBtn?.addEventListener("click", () => setMenu(false));
  panel?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  function money(n) {
    return "$" + n;
  }

  function idx(i) {
    return String(i + 1).padStart(2, "0");
  }

  function productCard(p, i) {
    return `
      <a class="card" data-tags="${p.tags.join(" ")}" href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.fullName}" />
        <div class="card__body">
          <span class="card__idx">${idx(i)} / LOOKBOOK</span>
          <h3>${p.name}</h3>
          <div class="card__row"><span>${p.size}</span><span>${money(p.price)}</span></div>
        </div>
      </a>
    `;
  }

  const catalog = document.getElementById("catalog");
  if (catalog) {
    catalog.innerHTML = products.map(productCard).join("");
    const filters = document.querySelectorAll("[data-filter]");
    filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.forEach((b) => b.classList.remove("is-on"));
        btn.classList.add("is-on");
        const tag = btn.dataset.filter;
        catalog.querySelectorAll(".card").forEach((card) => {
          const show = tag === "all" || card.dataset.tags.includes(tag);
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  const lookbook = document.getElementById("lookbook");
  if (lookbook) {
    lookbook.innerHTML = products
      .map(
        (p, i) => `
        <a class="look" href="product.html?id=${p.id}">
          <img src="${p.image}" alt="${p.fullName}" />
          <div class="look__meta">
            <div>
              <strong>${p.name}</strong>
              ${idx(i)} · ${p.size}
            </div>
            <span>${money(p.price)}</span>
          </div>
        </a>`
      )
      .join("");
  }

  const wallGrid = document.getElementById("wall-grid");
  if (wallGrid) {
    wallGrid.innerHTML = products.map(productCard).join("");
  }

  if (page === "product") {
    const params = new URLSearchParams(location.search);
    const product = products.find((p) => p.id === params.get("id")) || products[0];
    const root = document.getElementById("product-root");
    if (root && product) {
      document.title = `${product.name} · JOIRUSH`;
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", product.blurb);
      root.innerHTML = `
        <article class="product">
          <img src="${product.image}" alt="${product.fullName}" />
          <div class="product__copy">
            <p class="kicker">Handmade wall art · Orlando</p>
            <h1>${product.fullName}</h1>
            <p class="price">${money(product.price)}</p>
            <p class="lede" style="margin-top:0.8rem">${product.blurb}</p>
            <ul class="spec-list">
              ${product.specs.map((s) => `<li>${s}</li>`).join("")}
              <li>Processing about 14 days</li>
              <li>Returns not accepted</li>
            </ul>
            <div class="hero__actions">
              <a class="btn btn-lime" href="${product.etsy}" target="_blank" rel="noopener">Buy on Etsy</a>
              <a class="btn btn-ghost" href="custom.html">Commission a flavor</a>
            </div>
          </div>
        </article>
      `;
    }
  }

  const form = document.getElementById("custom-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const brief = [
        "JOIRUSH custom request",
        `Name: ${data.get("name") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Type: ${data.get("type") || ""}`,
        `Notes: ${data.get("notes") || ""}`
      ].join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(brief).catch(() => {});
      }
      const note = document.getElementById("form-ok");
      if (note) note.classList.add("is-show");
      window.open(shop, "_blank", "noopener");
    });
  }
})();
