/* Cornerstone Collection — shop page logic */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("shop-grid");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const categoryWrap = document.getElementById("category-filters");
  const sizeWrap = document.getElementById("size-filters");
  const colorWrap = document.getElementById("color-filters");
  const priceRange = document.getElementById("price-range");
  const priceRangeVal = document.getElementById("price-range-val");
  const resultCount = document.getElementById("result-count");
  const clearBtn = document.getElementById("clear-filters");

  const state = {
    search: "",
    categories: new Set(),
    sizes: new Set(),
    colors: new Set(),
    maxPrice: 400,
    sort: "newest"
  };

  // Per-product UI selection (size/color/qty) kept outside global cart state
  const selection = {};
  PRODUCTS.forEach(p => {
    selection[p.id] = { size: p.sizes[1] || p.sizes[0], color: p.colors[0].name, qty: 1 };
  });

  /* Build category filters */
  const categories = [...new Set(PRODUCTS.map(p => p.category))];
  categoryWrap.innerHTML = categories
    .map(
      c => `<label class="filter-option"><input type="checkbox" value="${c}" data-filter="category"> ${c}</label>`
    )
    .join("");

  /* Build size filters */
  const allSizes = ["S", "M", "L", "XL"];
  sizeWrap.innerHTML = allSizes
    .map(s => `<span class="size-chip" data-filter="size" data-value="${s}">${s}</span>`)
    .join("");

  /* Build color filters */
  const colorMap = new Map();
  PRODUCTS.forEach(p => p.colors.forEach(c => colorMap.set(c.name, c.hex)));
  colorWrap.innerHTML = [...colorMap.entries()]
    .map(
      ([name, hex]) =>
        `<span class="swatch" data-filter="color" data-value="${name}" style="background:${hex};" title="${name}"></span>`
    )
    .join("");

  categoryWrap.addEventListener("change", e => {
    const val = e.target.value;
    if (e.target.checked) state.categories.add(val);
    else state.categories.delete(val);
    render();
  });

  sizeWrap.addEventListener("click", e => {
    const chip = e.target.closest(".size-chip");
    if (!chip) return;
    const val = chip.dataset.value;
    chip.classList.toggle("selected");
    if (state.sizes.has(val)) state.sizes.delete(val);
    else state.sizes.add(val);
    render();
  });

  colorWrap.addEventListener("click", e => {
    const sw = e.target.closest(".swatch");
    if (!sw) return;
    const val = sw.dataset.value;
    sw.classList.toggle("active");
    if (state.colors.has(val)) state.colors.delete(val);
    else state.colors.add(val);
    render();
  });

  priceRange.addEventListener("input", () => {
    state.maxPrice = Number(priceRange.value);
    priceRangeVal.textContent = `$${state.maxPrice}`;
    render();
  });

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value.trim().toLowerCase();
    render();
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    render();
  });

  clearBtn.addEventListener("click", () => {
    state.search = "";
    state.categories.clear();
    state.sizes.clear();
    state.colors.clear();
    state.maxPrice = 400;
    searchInput.value = "";
    priceRange.value = 400;
    priceRangeVal.textContent = "$400";
    categoryWrap.querySelectorAll("input").forEach(i => (i.checked = false));
    sizeWrap.querySelectorAll(".size-chip").forEach(c => c.classList.remove("selected"));
    colorWrap.querySelectorAll(".swatch").forEach(s => s.classList.remove("active"));
    render();
  });

  function filteredProducts() {
    let list = PRODUCTS.filter(p => {
      if (state.search && !`${p.name} ${p.desc} ${p.category}`.toLowerCase().includes(state.search)) return false;
      if (state.categories.size && !state.categories.has(p.category)) return false;
      if (state.sizes.size && !p.sizes.some(s => state.sizes.has(s))) return false;
      if (state.colors.size && !p.colors.some(c => state.colors.has(c.name))) return false;
      if (p.price > state.maxPrice) return false;
      return true;
    });

    switch (state.sort) {
      case "price-low":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list.sort((a, b) => b.price - a.price);
        break;
      case "bestselling":
        list.sort((a, b) => b.sales - a.sales);
        break;
      default:
        list.sort((a, b) => a.dateAdded - b.dateAdded);
    }
    return list;
  }

  function cardTemplate(p) {
    const sel = selection[p.id];
    return `
    <div class="product-card shop-card corners" data-id="${p.id}">
      <div class="product-media">
        <span class="product-tag">${p.tag}</span>
        <img src="${p.image}" alt="${p.name} — ${p.desc}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-price">${p.oldPrice ? `<span class="old">${fmtPrice(p.oldPrice)}</span>` : ""}${fmtPrice(p.price)}</div>

        <div class="size-row" role="group" aria-label="Select size">
          ${p.sizes
            .map(
              s => `<span class="size-chip ${s === sel.size ? "selected" : ""}" data-size="${s}">${s}</span>`
            )
            .join("")}
        </div>

        <div class="color-row" role="group" aria-label="Select color">
          ${p.colors
            .map(
              c =>
                `<span class="color-dot ${c.name === sel.color ? "selected" : ""}" data-color="${c.name}" style="background:${c.hex};" title="${c.name}"></span>`
            )
            .join("")}
          <span style="font-size:12px;color:var(--taupe);margin-left:4px;" class="color-label">${sel.color}</span>
        </div>

        <div class="qty-row">
          <button class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
          <span class="qty-val">${sel.qty}</span>
          <button class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
        </div>

        <button class="btn btn-primary btn-block add-cart-btn" data-action="add">Add to Cart</button>
      </div>
    </div>`;
  }

  function render() {
    const list = filteredProducts();
    resultCount.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    grid.innerHTML = list.length
      ? list.map(cardTemplate).join("")
      : `<div class="no-results">No products match your filters.<br><span class="clear-filters" id="clear-inline">Clear filters</span></div>`;

    const inlineClear = document.getElementById("clear-inline");
    if (inlineClear) inlineClear.addEventListener("click", () => clearBtn.click());
  }

  grid.addEventListener("click", e => {
    const card = e.target.closest(".product-card");
    if (!card) return;
    const id = card.dataset.id;
    const p = getProductById(id);
    const sel = selection[id];

    const sizeChip = e.target.closest("[data-size]");
    if (sizeChip) {
      sel.size = sizeChip.dataset.size;
      card.querySelectorAll(".size-row .size-chip").forEach(c => c.classList.toggle("selected", c.dataset.size === sel.size));
      return;
    }

    const colorDot = e.target.closest("[data-color]");
    if (colorDot) {
      sel.color = colorDot.dataset.color;
      card.querySelectorAll(".color-dot").forEach(c => c.classList.toggle("selected", c.dataset.color === sel.color));
      card.querySelector(".color-label").textContent = sel.color;
      return;
    }

    const action = e.target.closest("[data-action]")?.dataset.action;
    if (action === "inc") {
      sel.qty = Math.min(sel.qty + 1, 20);
      card.querySelector(".qty-val").textContent = sel.qty;
    } else if (action === "dec") {
      sel.qty = Math.max(sel.qty - 1, 1);
      card.querySelector(".qty-val").textContent = sel.qty;
    } else if (action === "add") {
      Cart.addItem({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
        size: sel.size,
        color: sel.color,
        qty: sel.qty
      });
      showToast(`Added ${p.name} (${sel.size}, ${sel.color}) × ${sel.qty} to bag`);
    }
  });

  render();
});
