// =====================================================
// EverLove PetCo. — Official Shop & Service Settings
// =====================================================
const SHOP_CONFIG = {
  brandName: "EverLove PetCo.",
  location: "Patna, Bihar",
  whatsappNumber: "917091344565",
  phoneDisplay: "+91 70913 44565",
  website: "everlovepetco.in",
  freeDeliveryThreshold: 1500,
  deliveryFee: 80,
  gstRate: 0.18,
  currencySymbol: "₹",
};

const SERVICES = [
  {
    id: "trial-walk",
    name: "Introductory Trial Walk",
    category: "Walking & Bundles",
    badge: "Best First Step",
    featured: true,
    price: 99,
    unit: "first walk",
    gstApplicable: false,
    description: "Try our calm, safe doorstep dog walking service (20 min walk time) before choosing a monthly plan.",
    bullets: ["20 min walk time", "First-time customer offer", "Doorstep pickup & drop"],
    actionType: "book",
    ctaLabel: "Book ₹99 Walk",
  },
  {
    id: "dog-walking",
    name: "Dog Walking (< 5 km)",
    category: "Walking & Bundles",
    badge: "Monthly Plan",
    featured: false,
    price: 5500,
    unit: "/ month",
    pricePrefix: "Starting at ",
    gstApplicable: true,
    description: "Reliable daily dog walks within 5 km — 20 min walk time each time with structured exercise and safe leash handling.",
    bullets: ["20 min walk time each time", "Consistent daily time slots", "Within < 5 km radius"],
    actionType: "book",
    ctaLabel: "Book Plan",
  },
  {
    id: "vip-bundle",
    name: "VIP Bundle (Walking + Grooming)",
    category: "Walking & Bundles",
    badge: "Most Popular",
    featured: true,
    price: 6300,
    unit: "/ month",
    gstApplicable: true,
    description: "Complete monthly care combining daily dog walking (20 min each time) with scheduled doorstep grooming.",
    bullets: ["20 min walk time each time", "Daily walking + grooming care", "Priority slot scheduling"],
    actionType: "book",
    ctaLabel: "Book VIP Bundle",
  },
  {
    id: "doorstep-grooming",
    name: "Doorstep Pet Grooming",
    category: "Grooming",
    badge: "At Your Home",
    featured: false,
    price: 1500,
    unit: "/ session",
    gstApplicable: true,
    description: "Stress-free grooming right at your home — no travel, no salon cages, gentle handling.",
    bullets: ["Bath, blow dry & brushing", "Nail trim & ear cleaning", "Clean-up included"],
    actionType: "book",
    ctaLabel: "Book Grooming",
  },
  {
    id: "obedience-training",
    name: "Obedience & Behavior Training",
    category: "Training & Boarding",
    badge: "12-Session Pack",
    featured: false,
    price: 7500,
    unit: "12 sessions",
    gstApplicable: true,
    description: "Structured home training focused on leash manners, jumping, biting, and barking correction.",
    bullets: ["Leash manners & recall", "Jumping & biting control", "Barking correction"],
    actionType: "book",
    ctaLabel: "Book Training",
  },
  {
    id: "home-boarding",
    name: "Home-Style Pet Boarding",
    category: "Training & Boarding",
    badge: "Cage-Free Care",
    featured: false,
    price: 750,
    unit: "/ day",
    gstApplicable: true,
    description: "Warm, home-style boarding with regular walks, meal routines, and attentive care while you travel.",
    bullets: ["Comfortable home environment", "Regular walks & meal routines", "Loving supervision"],
    actionType: "book",
    ctaLabel: "Book Boarding",
  },
  {
    id: "food-delivery",
    name: "Pet Food & Accessories Delivery",
    category: "Delivery",
    badge: "Free ₹1,500+",
    featured: false,
    price: 1500,
    unit: "free delivery threshold",
    customPriceLabel: "Free Delivery",
    customSubLabel: "On orders of ₹1,500 and above",
    gstApplicable: false,
    description: "Quality dog food, treats, toys, and bowls delivered straight to your doorstep in Patna.",
    bullets: ["Free doorstep delivery ₹1,500+", "Fast home delivery in Patna", "Quick WhatsApp ordering"],
    actionType: "shop",
    ctaLabel: "Browse Catalog",
  },
  {
    id: "vet-medicine",
    name: "Veterinary Medicine Delivery",
    category: "Delivery",
    badge: "Up to 20% Off",
    featured: false,
    price: 0,
    unit: "",
    customPriceLabel: "Up to 20% Off",
    customSubLabel: "Vet-approved prescriptions",
    gstApplicable: false,
    description: "Genuine, vet-approved prescription medicines delivered to your doorstep with customer savings.",
    bullets: ["Vet-approved prescriptions", "Up to 20% customer discount", "Send prescription on WhatsApp"],
    actionType: "medicine",
    ctaLabel: "Request Meds",
  },
];

const PRODUCTS = [
  {
    id: "heritage-kibble-pack",
    name: "Signature Chicken & Rice Kibble",
    category: "Food & Treats",
    pet: "Dogs",
    rating: 4.9,
    reviews: 124,
    image: "./assets/prod_pouch.jpg",
    shortDesc: "Slow-baked daily nutrition for healthy coats, digestion, and energy.",
    description:
      "Formulated for active breeds including German Shepherds, Labradors, and Indies. No artificial colors, packed in resealable kraft freshness pouches.",
    variants: [
      { label: "1.5 kg", price: 649 },
      { label: "3 kg", price: 1199 },
      { label: "6 kg", price: 2199 },
    ],
  },
  {
    id: "daily-crunch-bites",
    name: "Wholesome Daily Meal Bites",
    category: "Food & Treats",
    pet: "All Dogs",
    rating: 4.8,
    reviews: 86,
    image: "./assets/prod_kibble.jpg",
    shortDesc: "Crunchy high-protein kibble bites enriched with omega-3 and prebiotics.",
    description:
      "Gentle on sensitive tummies and easy to portion as daily meals or rewarding training treats. High palatability even for picky eaters.",
    variants: [
      { label: "500 g", price: 299 },
      { label: "1.2 kg", price: 599 },
      { label: "3 kg", price: 1299 },
    ],
  },
  {
    id: "cotton-tug-rope",
    name: "Braided Cotton Tug Rope",
    category: "Toys & Play",
    pet: "Dogs",
    rating: 4.7,
    reviews: 63,
    image: "./assets/prod_rope.jpg",
    shortDesc: "Tightly woven natural cotton rope that cleans teeth during playtime.",
    description:
      "Built for enthusiastic tug-of-war sessions without harsh dyes or plastics. Soft on gums while durable enough for medium and large breeds.",
    variants: [
      { label: "Medium (30 cm)", price: 299 },
      { label: "Large (42 cm)", price: 429 },
    ],
  },
  {
    id: "amber-plush-bone",
    name: "Woven Amber Plush Bone",
    category: "Toys & Play",
    pet: "All Pets",
    rating: 4.8,
    reviews: 52,
    image: "./assets/prod_plush.jpg",
    shortDesc: "Soft linen-blend cuddle bone with a gentle squeaker for calm play.",
    description:
      "Warm textured outer fabric with double-stitched seams — perfect for indoor fetch, crate comfort, and gentle naptime companionship.",
    variants: [
      { label: "Standard", price: 349 },
      { label: "Jumbo", price: 499 },
    ],
  },
  {
    id: "hardwood-chew-stick",
    name: "Smooth Hardwood Chew Dumbbell",
    category: "Toys & Play",
    pet: "Dogs",
    rating: 4.6,
    reviews: 41,
    image: "./assets/prod_chew.jpg",
    shortDesc: "Splinter-resistant smooth wooden chew toy to satisfy natural chewing.",
    description:
      "Ergonomic dumbbell shape that encourages healthy jaw exercise and keeps curious pups entertained away from furniture.",
    variants: [
      { label: "Small / Pup", price: 329 },
      { label: "Large", price: 449 },
    ],
  },
  {
    id: "pine-ceramic-bowl",
    name: "Matte Pine Ceramic Bowl",
    category: "Bowls & Gear",
    pet: "All Pets",
    rating: 4.9,
    reviews: 98,
    image: "./assets/prod_bowl.jpg",
    shortDesc: "Heavyweight stoneware food & water bowl that stays put on tile floors.",
    description:
      "Lead-free matte forest-green glaze that is dishwasher-safe, easy to sanitize, and resistant to tipping or scratching.",
    variants: [
      { label: "600 ml", price: 549 },
      { label: "1.1 L", price: 799 },
    ],
  },
  {
    id: "starter-nutrition-bundle",
    name: "Puppy & Adult Starter Meal Kit",
    category: "Food & Treats",
    pet: "Dogs",
    rating: 4.9,
    reviews: 74,
    image: "./assets/food.jpg",
    shortDesc: "Resealable kibble pouch paired with a ceramic serving bowl and scoop.",
    description:
      "Everything you need to upgrade mealtime — our signature natural kibble bag alongside a matching stoneware bowl for clean daily feeding.",
    variants: [
      { label: "1.5 kg Bundle", price: 1149 },
      { label: "3 kg Bundle", price: 1599 },
    ],
  },
  {
    id: "spa-bath-care-kit",
    name: "Botanical Bath & Coat Care Kit",
    category: "Grooming",
    pet: "All Pets",
    rating: 4.9,
    reviews: 57,
    image: "./assets/grooming.jpg",
    shortDesc: "Mild oat & aloe shampoo with a soft absorbent towel for home baths.",
    description:
      "The exact gentle formula used in our EverLove doorstep grooming sessions — helps keep double coats clean, fresh, and itch-free.",
    variants: [
      { label: "250 ml Kit", price: 699 },
      { label: "500 ml Family", price: 1099 },
    ],
  },
];

const BOOKABLE_SERVICES = SERVICES.filter((s) => s.actionType === "book");

const STORAGE_KEYS = {
  cart: "everlove_petco_cart_v2",
  bookings: "everlove_petco_bookings_v2",
};

// State
const state = {
  serviceFilter: "All",
  category: "All",
  search: "",
  sort: "featured",
  cart: loadJSON(STORAGE_KEYS.cart, []),
  bookings: loadJSON(STORAGE_KEYS.bookings, []),
  activeProductId: null,
  activeVariantIdx: 0,
  deferredInstallPrompt: null,
};

// Helpers
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}

function formatPrice(amount) {
  return `${SHOP_CONFIG.currencySymbol}${Number(Math.round(amount)).toLocaleString("en-IN")}`;
}

function calcServiceTotal(service) {
  const gst = service.gstApplicable ? Math.round(service.price * SHOP_CONFIG.gstRate) : 0;
  return { base: service.price, gst, total: service.price + gst };
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[ch];
  });
}

function getWhatsAppUrl(message) {
  return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Rendering: Doorstep Services
function renderServices() {
  const grid = document.getElementById("services-grid");
  const filtered =
    state.serviceFilter === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === state.serviceFilter);

  grid.innerHTML = filtered
    .map((s) => {
      const priceInfo = s.customPriceLabel
        ? `<strong>${escapeHTML(s.customPriceLabel)}</strong><span>${escapeHTML(s.customSubLabel)}</span>`
        : (() => {
            const gstLine = s.gstApplicable
              ? `${escapeHTML(s.unit)} &middot; + 18% GST`
              : `${escapeHTML(s.unit)}`;
            return `<strong>${s.pricePrefix ? escapeHTML(s.pricePrefix) : ""}${formatPrice(s.price)}</strong><span>${gstLine}</span>`;
          })();

      const btnClass = s.featured ? "btn btn-amber btn-sm" : "btn btn-primary btn-sm";
      return `
        <article class="service-card ${s.featured ? "featured" : ""}">
          <div class="service-card-top">
            <span class="service-tag ${s.featured ? "amber" : ""}">${escapeHTML(s.badge)}</span>
            <span style="font-size: 11.5px; color: var(--muted); font-weight: 600;">${escapeHTML(s.category)}</span>
          </div>
          <h3>${escapeHTML(s.name)}</h3>
          <p>${escapeHTML(s.description)}</p>
          <ul class="service-bullets">
            ${s.bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
          </ul>
          <div class="service-card-foot">
            <div class="service-price">${priceInfo}</div>
            <button type="button" class="${btnClass}" data-service-action="${s.actionType}" data-service-id="${s.id}" style="white-space: nowrap; flex-shrink: 0;">
              ${escapeHTML(s.ctaLabel)}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  const select = document.getElementById("book-service");
  select.innerHTML = BOOKABLE_SERVICES.map((s) => {
    const prefix = s.pricePrefix ? s.pricePrefix : "";
    const label = s.gstApplicable
      ? `${s.name} — ${prefix}${formatPrice(s.price)} ${s.unit} (+ 18% GST)`
      : `${s.name} — ${prefix}${formatPrice(s.price)} (${s.unit})`;
    return `<option value="${s.id}">${escapeHTML(label)}</option>`;
  }).join("");
  updateBookingPriceSummary();
}

function updateBookingPriceSummary() {
  const select = document.getElementById("book-service");
  const summary = document.getElementById("booking-price-summary");
  if (!select || !summary) return;
  const service = BOOKABLE_SERVICES.find((s) => s.id === select.value) || BOOKABLE_SERVICES[0];

  if (service.gstApplicable) {
    summary.innerHTML = `
      <div class="gst-summary-row total" style="margin: 0; padding: 0; border: 0;">
        <span>${escapeHTML(service.name)} (${escapeHTML(service.unit)})</span>
        <span>${service.pricePrefix ? escapeHTML(service.pricePrefix) : ""}${formatPrice(service.price)} + 18% GST</span>
      </div>
    `;
  } else {
    summary.innerHTML = `
      <div class="gst-summary-row total" style="margin: 0; padding: 0; border: 0;">
        <span>${escapeHTML(service.name)} (${escapeHTML(service.unit)})</span>
        <span>${formatPrice(service.price)}</span>
      </div>
    `;
  }
}

// Rendering: Products
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchesCat = state.category === "All" || p.category === state.category;
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q) ||
      p.pet.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
  } else if (state.sort === "rating") {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }
  return list;
}

function getProductCartCount(productId) {
  return state.cart
    .filter((item) => item.productId === productId)
    .reduce((sum, item) => sum + item.qty, 0);
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const list = getFilteredProducts();

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <p style="margin: 0 0 12px; font-weight: 600; color: var(--pine);">No products matched your search.</p>
        <button type="button" class="btn btn-outline btn-sm" id="reset-filters-btn">Show all products</button>
      </div>
    `;
    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.category = "All";
        state.search = "";
        document.getElementById("search-input").value = "";
        syncCategoryChips();
        renderProducts();
      });
    }
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const base = p.variants[0];
      const qtyInCart = getProductCartCount(p.id);
      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media" data-open-detail="${p.id}">
            <img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" />
            <span class="product-pet-tag">${escapeHTML(p.pet)}</span>
          </div>
          <div class="product-body">
            <div class="product-rating" aria-label="Rated ${p.rating} out of 5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>${p.rating}</span>
              <span style="opacity: 0.6;">(${p.reviews})</span>
            </div>
            <h3 class="product-title" data-open-detail="${p.id}">${escapeHTML(p.name)}</h3>
            <p class="product-desc">${escapeHTML(p.shortDesc)}</p>
            <div class="product-foot">
              <div class="price-wrap">
                <span class="price">${formatPrice(base.price)}</span>
                <span class="price-unit">${escapeHTML(base.label)}</span>
              </div>
              <button type="button" class="add-btn ${qtyInCart > 0 ? "in-cart" : ""}" data-quick-add="${p.id}">
                ${qtyInCart > 0 ? `${qtyInCart} in cart` : "+ Add"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function syncCategoryChips() {
  document.querySelectorAll("#category-chips .chip").forEach((chip) => {
    const isActive = chip.dataset.category === state.category;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-selected", String(isActive));
  });
}

// Cart Logic (Doorstep Delivery Only)
function addToCart(productId, variantIdx = 0) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const variant = product.variants[variantIdx] || product.variants[0];
  const existing = state.cart.find(
    (item) => item.productId === productId && item.variantLabel === variant.label
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      productId,
      name: product.name,
      image: product.image,
      variantLabel: variant.label,
      price: variant.price,
      qty: 1,
    });
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
  renderProducts();
  showToast(`Added ${product.name} (${variant.label})`);
}

function updateCartQty(idx, delta) {
  const item = state.cart[idx];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
  renderProducts();
}

function removeCartItem(idx) {
  state.cart.splice(idx, 1);
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderCart();
  renderProducts();
}

function renderCart() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const qualifiesFree = subtotal >= SHOP_CONFIG.freeDeliveryThreshold;
  const delivery = state.cart.length === 0 ? 0 : qualifiesFree ? 0 : SHOP_CONFIG.deliveryFee;
  const total = subtotal + delivery;

  ["cart-badge", "mobile-cart-badge"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = String(count);
    el.hidden = count === 0;
  });

  const shippingText = document.getElementById("shipping-text");
  const shippingFill = document.getElementById("shipping-fill");
  const remaining = Math.max(0, SHOP_CONFIG.freeDeliveryThreshold - subtotal);
  const pct = Math.min(100, (subtotal / SHOP_CONFIG.freeDeliveryThreshold) * 100);
  shippingFill.style.width = `${pct}%`;
  if (subtotal >= SHOP_CONFIG.freeDeliveryThreshold) {
    shippingText.textContent = "You unlocked FREE doorstep delivery!";
  } else {
    shippingText.textContent = `Add ${formatPrice(remaining)} more for free doorstep delivery`;
  }

  const body = document.getElementById("cart-items");
  const foot = document.getElementById("cart-footer");
  if (!state.cart.length) {
    body.innerHTML = `
      <div class="empty-state" style="margin-top: 24px;">
        <p style="margin: 0 0 12px; font-weight: 600; color: var(--pine);">Your delivery cart is empty</p>
        <p style="margin: 0 0 16px; font-size: 13.5px;">Free doorstep delivery on pet food &amp; accessories orders of ₹1,500+.</p>
        <button type="button" class="btn btn-primary btn-sm" data-close-all>Browse Delivery Catalog</button>
      </div>
    `;
    foot.style.display = "none";
  } else {
    foot.style.display = "block";
    body.innerHTML = state.cart
      .map(
        (item, idx) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${escapeHTML(item.name)}" />
            <div>
              <p class="cart-item-title">${escapeHTML(item.name)}</p>
              <p class="cart-item-variant">${escapeHTML(item.variantLabel)} &middot; ${formatPrice(item.price)} each</p>
              <div class="cart-item-row">
                <div style="display: flex; align-items: center;">
                  <div class="qty-control">
                    <button type="button" data-qty-minus="${idx}" aria-label="Decrease quantity">&minus;</button>
                    <span>${item.qty}</span>
                    <button type="button" data-qty-plus="${idx}" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" class="remove-link" data-remove="${idx}">Remove</button>
                </div>
                <strong style="color: var(--pine);">${formatPrice(item.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `
      )
      .join("");
  }

  document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("cart-delivery").textContent = delivery === 0 ? "Free" : formatPrice(delivery);
  document.getElementById("cart-total").textContent = formatPrice(total);
}

// Modals & Drawers
function closeAllOverlays() {
  document.getElementById("backdrop").classList.remove("open");
  document.querySelectorAll(".drawer, .modal").forEach((el) => {
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

function openOverlay(id) {
  closeAllOverlays();
  const el = document.getElementById(id);
  if (!el) return;
  document.getElementById("backdrop").classList.add("open");
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// Product Detail Modal
function openProductDetail(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.activeProductId = productId;
  state.activeVariantIdx = 0;
  renderProductDetail();
  openOverlay("product-modal");
}

function renderProductDetail() {
  const product = PRODUCTS.find((p) => p.id === state.activeProductId);
  if (!product) return;
  const variant = product.variants[state.activeVariantIdx];
  document.getElementById("detail-title").textContent = product.name;
  document.getElementById("product-detail-body").innerHTML = `
    <img class="detail-img" src="${product.image}" alt="${escapeHTML(product.name)}" />
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px;">
      <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--amber-hover);">${escapeHTML(product.category)} &middot; ${escapeHTML(product.pet)}</span>
      <span class="product-rating" style="margin: 0;">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        ${product.rating} (${product.reviews} reviews)
      </span>
    </div>
    <p style="margin: 8px 0 14px; color: var(--muted); font-size: 14.5px;">${escapeHTML(product.description)}</p>
    <strong style="font-size: 13px; color: var(--pine);">Select size / pack:</strong>
    <div class="variant-row">
      ${product.variants
        .map(
          (v, idx) => `
            <button type="button" class="variant-btn ${idx === state.activeVariantIdx ? "active" : ""}" data-select-variant="${idx}">
              ${escapeHTML(v.label)} &middot; ${formatPrice(v.price)}
            </button>
          `
        )
        .join("")}
    </div>
    <button type="button" class="btn btn-primary btn-full" id="detail-add-btn">
      Add to Delivery Cart &mdash; ${formatPrice(variant.price)}
    </button>
  `;

  document.getElementById("detail-add-btn").addEventListener("click", () => {
    addToCart(product.id, state.activeVariantIdx);
    closeAllOverlays();
  });
}

// Bookings Logic
function updateBookingsBadges() {
  const count = state.bookings.length;
  ["bookings-badge", "mobile-bookings-badge"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = String(count);
    el.hidden = count === 0;
  });
}

function renderBookingsList() {
  const container = document.getElementById("bookings-list-body");
  if (!state.bookings.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p style="margin: 0 0 8px; font-weight: 600; color: var(--pine);">No bookings saved yet</p>
        <p style="margin: 0 0 16px; font-size: 13.5px;">Book a ₹99 trial walk, monthly plan, doorstep grooming, training, or home-style boarding.</p>
        <button type="button" class="btn btn-primary btn-sm" id="book-first-btn">Book a Service</button>
      </div>
    `;
    const btn = document.getElementById("book-first-btn");
    if (btn) btn.addEventListener("click", () => openBookingModal("trial-walk"));
    return;
  }

  container.innerHTML = state.bookings
    .map((b, idx) => {
      const priceText = b.gstApplicable
        ? `${formatPrice(b.basePrice)} + 18% GST`
        : `${formatPrice(b.basePrice)}`;
      const msg = `Hi ${SHOP_CONFIG.brandName}! Checking on my booking:\n• Service: ${b.serviceName}\n• Pricing: ${priceText}\n• Pet: ${b.petName} (${b.breed})\n• Start Date & Slot: ${b.date} | ${b.time}\n• Area: ${b.address}\n• Contact: ${b.owner}`;
      return `
        <div class="booking-card">
          <h4>${escapeHTML(b.serviceName)} &mdash; ${escapeHTML(b.petName)}</h4>
          <p>${escapeHTML(b.breed)} &middot; ${escapeHTML(b.date)} &middot; ${escapeHTML(b.time)}</p>
          <p style="margin-top: 2px;">${priceText} &middot; ${escapeHTML(b.address)}</p>
          <div class="booking-actions">
            <a class="btn btn-primary btn-sm" href="${getWhatsAppUrl(msg)}" target="_blank" rel="noopener">WhatsApp Us</a>
            <button type="button" class="btn btn-outline btn-sm" data-cancel-booking="${idx}">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function openBookingModal(serviceId) {
  const select = document.getElementById("book-service");
  if (serviceId) select.value = serviceId;
  updateBookingPriceSummary();
  const dateInput = document.getElementById("book-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
  if (!dateInput.value) dateInput.value = today;
  openOverlay("booking-modal");
}

// PWA Install Handling
function setupPWA() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Silent fallback if opened from file:// or inline preview
    });
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredInstallPrompt = event;
  });

  window.addEventListener("appinstalled", () => {
    state.deferredInstallPrompt = null;
    showToast("EverLove PetCo. installed on your device!");
  });
}

async function handleInstallClick() {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    const result = await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    if (result.outcome === "accepted") {
      showToast("Installing EverLove PetCo.…");
    }
    return;
  }
  openOverlay("install-modal");
}

// Init & Event Wiring
function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());
  document.getElementById("footer-whatsapp-link").href = getWhatsAppUrl(
    `Hi ${SHOP_CONFIG.brandName}! I'd like to inquire about your doorstep pet services in ${SHOP_CONFIG.location}.`
  );

  renderServices();
  renderProducts();
  renderCart();
  updateBookingsBadges();
  setupPWA();

  // Service filter chips
  document.getElementById("service-chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.serviceFilter = chip.dataset.serviceFilter;
    document.querySelectorAll("#service-chips .chip").forEach((c) => {
      const active = c.dataset.serviceFilter === state.serviceFilter;
      c.classList.toggle("active", active);
      c.setAttribute("aria-selected", String(active));
    });
    renderServices();
  });

  // Service card action buttons
  document.getElementById("services-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-service-action]");
    if (!btn) return;
    const action = btn.dataset.serviceAction;
    if (action === "book") {
      openBookingModal(btn.dataset.serviceId);
    } else if (action === "shop") {
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    } else if (action === "medicine") {
      openOverlay("medicine-modal");
    }
  });

  // Hero ₹99 trial walk CTA
  document.getElementById("hero-trial-cta").addEventListener("click", () => {
    openBookingModal("trial-walk");
  });

  // Medicine modal triggers
  ["open-medicine-btn", "footer-medicine-link"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => openOverlay("medicine-modal"));
  });

  // Medicine form submit
  document.getElementById("medicine-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const items = document.getElementById("med-items").value.trim();
    const pet = document.getElementById("med-pet").value.trim();
    const area = document.getElementById("med-area").value.trim();
    const owner = document.getElementById("med-owner").value.trim();
    const msg = `Hi ${SHOP_CONFIG.brandName}! I need Vet-Approved Medicine Delivery (up to 20% off):\n• Medicines / Prescription: ${items}\n• Pet: ${pet}\n• Area: ${area}\n• Contact: ${owner}\n\n(I will attach the prescription photo here if required.)`;
    e.target.reset();
    closeAllOverlays();
    window.open(getWhatsAppUrl(msg), "_blank", "noopener");
    showToast("Opening WhatsApp for medicine request!");
  });

  // Booking service dropdown updates GST summary
  document.getElementById("book-service").addEventListener("change", updateBookingPriceSummary);

  // Category chips (delivery shop)
  document.getElementById("category-chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.category = chip.dataset.category;
    syncCategoryChips();
    renderProducts();
  });

  // Search & sort
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Product grid delegated events
  document.getElementById("product-grid").addEventListener("click", (e) => {
    const quickAdd = e.target.closest("[data-quick-add]");
    if (quickAdd) {
      addToCart(quickAdd.dataset.quickAdd, 0);
      return;
    }
    const detailTrigger = e.target.closest("[data-open-detail]");
    if (detailTrigger) {
      openProductDetail(detailTrigger.dataset.openDetail);
    }
  });

  // Product modal variant switch
  document.getElementById("product-detail-body").addEventListener("click", (e) => {
    const vBtn = e.target.closest("[data-select-variant]");
    if (vBtn) {
      state.activeVariantIdx = Number(vBtn.dataset.selectVariant);
      renderProductDetail();
    }
  });

  // Cart drawer open & controls
  ["open-cart-btn", "mobile-cart-btn"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => openOverlay("cart-drawer"));
  });

  document.getElementById("cart-items").addEventListener("click", (e) => {
    const plus = e.target.closest("[data-qty-plus]");
    const minus = e.target.closest("[data-qty-minus]");
    const remove = e.target.closest("[data-remove]");
    if (plus) updateCartQty(Number(plus.dataset.qtyPlus), 1);
    else if (minus) updateCartQty(Number(minus.dataset.qtyMinus), -1);
    else if (remove) removeCartItem(Number(remove.dataset.remove));
    else if (e.target.closest("[data-close-all]")) closeAllOverlays();
  });

  document.getElementById("checkout-whatsapp-btn").addEventListener("click", () => {
    if (!state.cart.length) return;
    const customerName = document.getElementById("customer-name").value.trim() || "Customer";
    const area = document.getElementById("delivery-area").value.trim() || "Patna";
    const note = document.getElementById("order-note").value.trim();
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const delivery = subtotal >= SHOP_CONFIG.freeDeliveryThreshold ? 0 : SHOP_CONFIG.deliveryFee;

    const lines = [
      `Hi ${SHOP_CONFIG.brandName}! I'd like a doorstep delivery order:`,
      "",
      ...state.cart.map(
        (i) => `• ${i.name} (${i.variantLabel}) x${i.qty} = ${formatPrice(i.price * i.qty)}`
      ),
      "",
      `Subtotal: ${formatPrice(subtotal)}`,
      `Doorstep Delivery: ${delivery === 0 ? "FREE" : formatPrice(delivery)}`,
      `Total: ${formatPrice(subtotal + delivery)}`,
      `Name: ${customerName}`,
      `Delivery Area: ${area}`,
    ];
    if (note) lines.push(`Note: ${note}`);

    window.open(getWhatsAppUrl(lines.join("\n")), "_blank", "noopener");
    showToast("Opening WhatsApp with your delivery order!");
  });

  // Bookings list modal
  ["open-bookings-btn", "mobile-bookings-btn", "footer-bookings-link"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => {
      renderBookingsList();
      openOverlay("bookings-list-modal");
    });
  });

  document.getElementById("bookings-list-body").addEventListener("click", (e) => {
    const cancelBtn = e.target.closest("[data-cancel-booking]");
    if (!cancelBtn) return;
    state.bookings.splice(Number(cancelBtn.dataset.cancelBooking), 1);
    saveJSON(STORAGE_KEYS.bookings, state.bookings);
    updateBookingsBadges();
    renderBookingsList();
    showToast("Booking removed");
  });

  // Service booking form submit
  document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const serviceId = document.getElementById("book-service").value;
    const service = BOOKABLE_SERVICES.find((s) => s.id === serviceId) || BOOKABLE_SERVICES[0];
    const { base, gst, total } = calcServiceTotal(service);
    const booking = {
      id: Date.now(),
      serviceName: service.name,
      basePrice: base,
      gstAmount: gst,
      totalPrice: total,
      gstApplicable: service.gstApplicable,
      petName: document.getElementById("book-pet-name").value.trim(),
      breed: document.getElementById("book-breed").value.trim(),
      date: document.getElementById("book-date").value,
      time: document.getElementById("book-time").value,
      address: document.getElementById("book-address").value.trim(),
      owner: document.getElementById("book-owner").value.trim(),
    };
    state.bookings.unshift(booking);
    saveJSON(STORAGE_KEYS.bookings, state.bookings);
    updateBookingsBadges();
    e.target.reset();
    updateBookingPriceSummary();
    closeAllOverlays();
    showToast(`Booked ${service.name} for ${booking.petName}!`);

    const priceLine = service.gstApplicable
      ? `${formatPrice(base)} + 18% GST (${formatPrice(gst)}) = ${formatPrice(total)}`
      : `${formatPrice(base)}`;
    const msg = `Hi ${SHOP_CONFIG.brandName}! I'd like to book a doorstep service:\n• Service: ${booking.serviceName}\n• Pricing: ${priceLine}\n• Pet: ${booking.petName} (${booking.breed})\n• Start Date: ${booking.date}\n• Slot: ${booking.time}\n• Area/Address: ${booking.address}\n• Contact: ${booking.owner}`;
    window.open(getWhatsAppUrl(msg), "_blank", "noopener");
  });

  // Install button
  ["install-app-btn", "footer-install-link"].forEach((id) => {
    document.getElementById(id).addEventListener("click", handleInstallClick);
  });

  // Closing overlays
  document.getElementById("backdrop").addEventListener("click", closeAllOverlays);
  document.querySelectorAll("[data-close-all]").forEach((btn) => {
    btn.addEventListener("click", closeAllOverlays);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllOverlays();
  });

  // Highlight active bottom nav item on scroll
  const navLinks = document.querySelectorAll(".bottom-nav a[data-nav]");
  const sections = ["home", "services", "shop"].map((id) => document.getElementById(id));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.dataset.nav === entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => s && observer.observe(s));
  }
}

document.addEventListener("DOMContentLoaded", init);
