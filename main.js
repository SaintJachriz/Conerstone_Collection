/* Cornerstone Collection — shared site behavior */
document.addEventListener("DOMContentLoaded", () => {
  /* Sticky nav background on scroll */
  const nav = document.querySelector(".nav");
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 40) nav.classList.add("solid");
    else nav.classList.remove("solid");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav toggle */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
      toggle.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => links.classList.remove("open"))
    );
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach(el => io.observe(el));

  /* Newsletter form */
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", e => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input");
      if (!input.value || !input.checkValidity()) {
        input.focus();
        return;
      }
      newsletterForm.style.display = "none";
      const success = document.querySelector(".newsletter-success");
      if (success) success.style.display = "block";
      input.value = "";
    });
  }

  /* Cart drawer (present on shop/home) */
  const cartTrigger = document.querySelectorAll("[data-cart-open]");
  const drawer = document.querySelector(".cart-drawer");
  const overlay = document.querySelector(".cart-overlay");
  const closeBtn = document.querySelector(".cart-drawer .close-btn");

  function renderDrawer() {
    if (!drawer) return;
    const itemsWrap = drawer.querySelector(".cart-drawer-items");
    const items = Cart.getItems();
    if (items.length === 0) {
      itemsWrap.innerHTML = `<div class="cart-empty">Your bag is empty.<br><a href="shop.html" style="text-decoration:underline;color:var(--ink);">Continue shopping</a></div>`;
    } else {
      itemsWrap.innerHTML = items
        .map(
          i => `
        <div class="cart-line" data-line-id="${i.lineId}">
          <img src="${i.image}" alt="${i.name}">
          <div class="cart-line-info">
            <div class="cart-line-name">${i.name}</div>
            <div class="cart-line-meta">Size ${i.size} · ${i.color} · Qty ${i.qty}</div>
            <div class="cart-line-price">${fmtPrice(i.price * i.qty)}</div>
            <div class="cart-line-remove" data-remove="${i.lineId}">Remove</div>
          </div>
        </div>`
        )
        .join("");
    }
    const subtotalEl = drawer.querySelector(".drawer-subtotal");
    if (subtotalEl) subtotalEl.textContent = fmtPrice(Cart.subtotal());
  }

  if (drawer) {
    renderDrawer();
    document.addEventListener("cart:updated", renderDrawer);

    drawer.addEventListener("click", e => {
      const removeId = e.target.getAttribute?.("data-remove");
      if (removeId) Cart.removeItem(removeId);
    });
  }

  function openDrawer() {
    drawer?.classList.add("open");
    overlay?.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer?.classList.remove("open");
    overlay?.classList.remove("open");
    document.body.style.overflow = "";
  }
  cartTrigger.forEach(btn => btn.addEventListener("click", openDrawer));
  closeBtn?.addEventListener("click", closeDrawer);
  overlay?.addEventListener("click", closeDrawer);
});
