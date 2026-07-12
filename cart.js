/* Cornerstone Collection — cart utilities (localStorage-backed) */
const CART_KEY = "cornerstone_cart_v1";
const SHIPPING_FLAT = 12;
const FREE_SHIPPING_THRESHOLD = 250;

const Cart = {
  getItems() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  saveItems(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    document.dispatchEvent(new CustomEvent("cart:updated", { detail: { items } }));
  },

  addItem({ id, name, price, image, size, color, qty }) {
    const items = this.getItems();
    const lineId = `${id}__${size}__${color}`;
    const existing = items.find(i => i.lineId === lineId);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ lineId, id, name, price, image, size, color, qty });
    }
    this.saveItems(items);
  },

  updateQty(lineId, qty) {
    let items = this.getItems();
    if (qty <= 0) {
      items = items.filter(i => i.lineId !== lineId);
    } else {
      const item = items.find(i => i.lineId === lineId);
      if (item) item.qty = qty;
    }
    this.saveItems(items);
  },

  removeItem(lineId) {
    const items = this.getItems().filter(i => i.lineId !== lineId);
    this.saveItems(items);
  },

  clear() {
    this.saveItems([]);
  },

  count() {
    return this.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  subtotal() {
    return this.getItems().reduce((sum, i) => sum + i.qty * i.price, 0);
  },

  shipping() {
    const sub = this.subtotal();
    if (sub === 0) return 0;
    return sub >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  },

  total() {
    return this.subtotal() + this.shipping();
  }
};

function fmtPrice(n) {
  return `$${n.toFixed(2)}`;
}

function refreshCartBadges() {
  const count = Cart.count();
  document.querySelectorAll(".cart-badge").forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
    el.classList.remove("bump");
    void el.offsetWidth;
    el.classList.add("bump");
  });
}

document.addEventListener("cart:updated", refreshCartBadges);
document.addEventListener("DOMContentLoaded", refreshCartBadges);

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
