(() => {
  const data = window.VERAN;
  const page = document.body.dataset.page || "home";
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("is-open", open);
  });
  document.querySelectorAll(".site-nav a").forEach(link => {
    const activePage = Object.values(data.categories).some(category => category.file === `${page}.html`) ? "catalog" : page;
    if (link.dataset.page === activePage) link.setAttribute("aria-current", "page");
    link.addEventListener("click", () => { nav?.classList.remove("is-open"); menuButton?.setAttribute("aria-expanded", "false"); });
  });

  const grid = document.querySelector("[data-product-grid]");
  if (grid) {
    const category = data.categories[grid.dataset.productGrid];
    if (category) {
      const card = ([name, detail, image], index) => `<article class="product-card reveal" style="--delay:${index * 70}ms"><button class="photo-button" type="button" data-lightbox="${image}" data-caption="${name}" aria-label="Открыть фотографию: ${name}"><img src="${image}" alt="${name}" loading="lazy"><span class="zoom-mark" aria-hidden="true">↗</span></button><div class="product-info"><div><h3>${name}</h3><p>${detail}</p></div><a class="text-link" href="${data.telegram}" target="_blank" rel="noreferrer" aria-label="Заказать: ${name}">Узнать о наличии <span>↗</span></a></div></article>`;
      grid.innerHTML = category.products.map(card).join("");
      document.querySelector("[data-category-title]")?.replaceChildren(category.title);
      document.querySelector("[data-category-intro]")?.replaceChildren(category.intro);
      document.querySelectorAll(".category-pills a").forEach(link => { if (link.getAttribute("href") === category.file) link.setAttribute("aria-current", "page"); });
    }
  }

  document.querySelectorAll("[data-featured-grid]").forEach(grid => {
    const selected = ["earrings", "pendants", "bracelets", "sets"];
    grid.innerHTML = selected.map((key, index) => {
      const c = data.categories[key], p = c.products[0];
      return `<a class="category-card reveal" style="--delay:${index * 70}ms" href="${c.file}"><img src="${p[2]}" alt="${c.title}: ${p[0]}" loading="lazy"><span class="category-meta"><span>${c.eyebrow}</span><strong>${c.title}</strong></span><span class="circle-arrow" aria-hidden="true">↗</span></a>`;
    }).join("");
  });

  const reveal = () => {
    const items = document.querySelectorAll(".reveal:not(.shown)");
    if (!("IntersectionObserver" in window)) { items.forEach(item => item.classList.add("shown")); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("shown"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  };
  reveal();
  new MutationObserver(reveal).observe(document.body, { childList: true, subtree: true });

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
  const close = () => { lightbox?.classList.remove("is-open"); lightbox?.setAttribute("aria-hidden", "true"); document.body.classList.remove("modal-open"); };
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-lightbox]");
    if (trigger && lightbox) {
      lightboxImage.src = trigger.dataset.lightbox;
      lightboxImage.alt = trigger.dataset.caption || "Украшение VERÁN";
      lightboxCaption.textContent = trigger.dataset.caption || "";
      lightbox.classList.add("is-open"); lightbox.setAttribute("aria-hidden", "false"); document.body.classList.add("modal-open");
    } else if (lightbox?.classList.contains("is-open") && !event.target.closest(".lightbox figure img")) close();
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && lightbox?.classList.contains("is-open")) close(); });
  document.querySelectorAll("[data-back-catalog]").forEach(button => button.addEventListener("click", () => { window.location.href = "catalog.html"; }));
  document.querySelectorAll("[data-year]").forEach(node => node.textContent = new Date().getFullYear());
})();
