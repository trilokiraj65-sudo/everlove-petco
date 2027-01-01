// =====================================================
// EverLove PetCo. — Easy-to-Edit Settings (SHOP_CONFIG)
// =====================================================
// Edit your prices, offers, phone number, UPI ID, or
// social links right here — no need to touch HTML.
const SHOP_CONFIG = {
  // --- Business Identity ---
  brandName: "EverLove PetCo.",
  enterpriseName: "PREMIER PROSERVE SOLUTIONS",
  udyamNumber: "UDYAM-BR-26-0194424",
  location: "Patna, Bihar",
  website: "everlovepetco.in",

  // --- Phone & WhatsApp (no + or spaces for whatsappNumber) ---
  whatsappNumber: "917091344565",
  phoneDisplay: "+91 70913 44565",

  // --- Social Links ---
  instagramUrl: "https://instagram.com/everlove_pet_co",
  youtubeUrl: "https://www.youtube.com/@EVERLOVEPETCO",
  facebookUrl: "", // Optional: paste your Facebook Page URL later

  // --- Offers & Delivery ---
  offerBarText: "20-minute trial walk for ₹199",
  // Shown in booking bill & WhatsApp message (let us know before removing)
  websiteOffer: "10% OFF on service charge (Website Booking)",
  freeDeliveryThreshold: 1500, // Free delivery on orders of ₹1,500+
  deliveryFee: 80,             // Delivery fee below ₹1,500
  gstRate: 0.18,               // 18% GST note on applicable services
  currencySymbol: "₹",

  // --- Service Prices (shown on cards, dropdown & bills) ---
  prices: {
    trialWalk: 199,
    dogWalking: 5499,
    vipBundle: 7499,
    doorstepGrooming: 1499,
    obedienceTraining: 7500,
    homeBoarding: 750,
  },

  // --- UPI Payment (receive-only, ₹0 fee) ---
  upiId: "7091344565-1@centralbank",
  upiPayeeName: "EverLove PetCo.",
  // Optional: paste your free Zoho Invoice Customer Portal URL here
  zohoPortalUrl: "",
};

const SERVICES = [
  {
    id: "trial-walk",
    name: "Introductory Trial Walk",
    category: "Walking & Bundles",
    badge: "Best First Step",
    featured: true,
    price: SHOP_CONFIG.prices.trialWalk,
    unit: "first walk",
    gstApplicable: false,
    description: "Try our calm, safe doorstep dog walking service (20 min walk time) before choosing a monthly plan.",
    bullets: ["20 min walk time", "First-time customer offer", "Doorstep pickup & drop"],
    actionType: "book",
    ctaLabel: "Book ₹199 Walk",
  },
  {
    id: "dog-walking",
    name: "Dog Walking (< 5 km)",
    category: "Walking & Bundles",
    badge: "Monthly Plan",
    featured: false,
    price: SHOP_CONFIG.prices.dogWalking,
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
    price: SHOP_CONFIG.prices.vipBundle,
    unit: "/ month",
    pricePrefix: "Starting at ",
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
    price: SHOP_CONFIG.prices.doorstepGrooming,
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
    badge: "Home Training",
    featured: false,
    price: SHOP_CONFIG.prices.obedienceTraining,
    unit: "training pack",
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
    price: SHOP_CONFIG.prices.homeBoarding,
    unit: "/ day",
    gstApplicable: true,
    description: "Warm, home-style boarding with regular walks, meal routines, and attentive care while you travel.",
    bullets: ["Comfortable home environment", "Regular walks & meal routines", "Loving supervision"],
    actionType: "book",
    ctaLabel: "Book Boarding",
  },
];

const PRODUCTS = [
  {
    id: "heritage-kibble-pack",
    name: "Signature Chicken & Rice Kibble",
    category: "Food & Treats",
    pet: "Dogs",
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

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[ch];
  });
}

function getWhatsAppUrl(message) {
  return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function isAppInstalled() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

function syncInstallButtons() {
  const hide = isAppInstalled();
  ["install-app-btn", "footer-install-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === "BUTTON" && id === "footer-install-link") {
      el.parentElement.hidden = hide;
    } else {
      el.hidden = hide;
    }
  });
}

function syncOfflineBanner() {
  const banner = document.getElementById("offline-banner");
  if (!banner) return;
  banner.hidden = navigator.onLine;
}

function setupPhotoPlaceholders() {
  document.querySelectorAll(".photo-slot").forEach((slot) => {
    const img = slot.querySelector("img");
    if (!img) return;
    const showPlaceholder = () => {
      if (slot.classList.contains("is-missing")) return;
      const label = slot.dataset.placeholderLabel || "Photo coming soon";
      const file = slot.dataset.placeholderFile || "";
      slot.classList.add("is-missing");
      slot.innerHTML = `
        <span class="photo-placeholder-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
        </span>
        <span class="photo-placeholder-title">${escapeHTML(label)}</span>
        ${file ? `<span class="photo-placeholder-file">${escapeHTML(file)}</span>` : ""}
      `;
    };
    img.addEventListener("error", showPlaceholder, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      showPlaceholder();
    }
  });
}

// View Routing (#shop standalone view vs main home view)
function syncViewFromHash() {
  const isShop = window.location.hash === "#shop";
  document.body.classList.toggle("view-shop", isShop);
  document.querySelectorAll(".bottom-nav a[data-nav]").forEach((a) => {
    if (isShop) {
      a.classList.toggle("active", a.dataset.nav === "shop");
    } else if (window.location.hash === "#services") {
      a.classList.toggle("active", a.dataset.nav === "services");
    } else {
      a.classList.toggle("active", a.dataset.nav === "home");
    }
  });
  if (isShop) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function generateBillId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = String(Math.floor(100 + Math.random() * 900));
  return `ELP-${yy}${mm}${dd}-${rand}`;
}

function formatBillDate() {
  return new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function buildUpiUrl(amount, note) {
  const params = new URLSearchParams({
    pa: SHOP_CONFIG.upiId,
    pn: SHOP_CONFIG.upiPayeeName,
    tn: note,
    cu: "INR",
  });
  if (amount && amount > 0) {
    params.set("am", String(Number(amount).toFixed(2)));
  }
  return `upi://pay?${params.toString()}`;
}

function openBillModal(bill) {
  const hasUpi = Boolean(SHOP_CONFIG.upiId && SHOP_CONFIG.upiId.trim());
  const upiAmount = bill.upiAmount || 0;
  const upiNote = `EverLove PetCo ${bill.billId}`;
  const upiUrl = hasUpi ? buildUpiUrl(upiAmount, upiNote) : "";
  const qrUrl = hasUpi
    ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`
    : "";

  const rowsHtml = bill.items
    .map(
      (item) => `
        <tr>
          <td>
            <strong>${escapeHTML(item.name)}</strong>
            ${item.meta ? `<div style="font-size:11.5px;color:var(--muted);">${escapeHTML(item.meta)}</div>` : ""}
          </td>
          <td>${escapeHTML(item.qty)}</td>
          <td>${escapeHTML(item.amountText)}</td>
        </tr>
      `
    )
    .join("");

  const totalsHtml = bill.totals
    .map(
      (row) => `
        <div class="bill-totals-row ${row.grand ? "grand" : ""}">
          <span>${escapeHTML(row.label)}</span>
          <span>${escapeHTML(row.value)}</span>
        </div>
      `
    )
    .join("");

  const upiBlockHtml = hasUpi
    ? `
      <div class="upi-pay-box no-print">
        <p><strong>Pay via UPI — ₹0 Fee</strong><br /><span style="font-size:12px;color:var(--muted);">UPI ID: ${escapeHTML(SHOP_CONFIG.upiId)}</span></p>
        <img class="upi-qr" src="${qrUrl}" alt="Scan to pay EverLove PetCo. via UPI" loading="lazy" />
        <a class="btn btn-primary btn-sm" href="${upiUrl}">Open PhonePe / GPay / Paytm</a>
      </div>
    `
    : `
      <div class="upi-pay-box no-print">
        <p style="margin:0;"><strong>Free UPI Payment (₹0 Fee)</strong><br /><span style="font-size:12.5px;color:var(--muted);">Tap <strong>Send Bill on WhatsApp</strong> below to receive our UPI QR / ID and confirm your ${escapeHTML(bill.typeLabel.toLowerCase())}.</span></p>
      </div>
    `;

  const zohoBtnHtml = SHOP_CONFIG.zohoPortalUrl
    ? `<a class="btn btn-outline btn-sm btn-full" href="${escapeHTML(SHOP_CONFIG.zohoPortalUrl)}" target="_blank" rel="noopener">My Invoices (Zoho)</a>`
    : "";

  document.getElementById("bill-modal-title").textContent = `${bill.typeLabel} Ready`;
  document.getElementById("bill-modal-body").innerHTML = `
    <div class="bill-sheet" id="bill-sheet-print">
      <div class="bill-header">
        <div class="bill-brand">
          <img src="./assets/logo-trimmed.png" alt="EverLove PetCo." />
          <div>
            <h3>${escapeHTML(SHOP_CONFIG.brandName)}</h3>
            <small>Unit of ${escapeHTML(SHOP_CONFIG.enterpriseName)}</small>
            <small>${escapeHTML(SHOP_CONFIG.location)} &middot; ${escapeHTML(SHOP_CONFIG.phoneDisplay)}</small>
          </div>
        </div>
        <div class="bill-meta">
          <strong>${escapeHTML(bill.billId)}</strong>
          <span>${escapeHTML(bill.date)}</span>
          <span>${escapeHTML(bill.typeLabel)}</span>
        </div>
      </div>

      <div class="bill-customer">
        <div><span>Customer:</span><br /><strong>${escapeHTML(bill.customerName)}</strong></div>
        <div><span>Area / Address:</span><br /><strong>${escapeHTML(bill.area)}</strong></div>
        ${bill.petInfo ? `<div><span>Pet:</span><br /><strong>${escapeHTML(bill.petInfo)}</strong></div>` : ""}
        ${bill.slotInfo ? `<div><span>Schedule:</span><br /><strong>${escapeHTML(bill.slotInfo)}</strong></div>` : ""}
      </div>

      <table class="bill-table">
        <thead>
          <tr>
            <th>Item / Service</th>
            <th>Qty</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>

      <div class="bill-totals">${totalsHtml}</div>

      <p class="bill-footer-note">
        Udyam Reg: ${escapeHTML(SHOP_CONFIG.udyamNumber)} &middot; ${escapeHTML(SHOP_CONFIG.website)}<br />
        Thank you for choosing ${escapeHTML(SHOP_CONFIG.brandName)} (Care &bull; Love &bull; Trust)
      </p>
    </div>

    ${upiBlockHtml}

    <div class="bill-actions no-print">
      <a class="btn btn-amber btn-full" href="${getWhatsAppUrl(bill.whatsappText)}" target="_blank" rel="noopener">
        Send Bill on WhatsApp
      </a>
      <div class="bill-actions-row">
        <button type="button" class="btn btn-outline btn-sm" id="print-bill-btn">Print / Save PDF</button>
        <button type="button" class="btn btn-outline btn-sm" id="close-bill-done-btn">Done</button>
      </div>
      ${zohoBtnHtml}
    </div>
  `;

  document.getElementById("print-bill-btn").addEventListener("click", () => window.print());
  document.getElementById("close-bill-done-btn").addEventListener("click", closeAllOverlays);
  openOverlay("bill-modal");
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
      const gstLine = s.gstApplicable
        ? `${escapeHTML(s.unit)} &middot; + 18% GST`
        : `${escapeHTML(s.unit)}`;
      const priceInfo = `<strong>${s.pricePrefix ? escapeHTML(s.pricePrefix) : ""}${formatPrice(s.price)}</strong><span>${gstLine}</span>`;
      const btnClass = s.featured ? "btn btn-amber btn-sm" : "btn btn-primary btn-sm";
      return `
        <article class="service-card ${s.featured ? "featured" : ""}">
          <div class="service-card-top">
            <span class="service-tag ${s.featured ? "amber" : ""}">${escapeHTML(s.badge)}</span>
            <span style="font-size: 12px; color: var(--muted); font-weight: 600;">${escapeHTML(s.category)}</span>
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
      <div class="gst-summary-row">
        <span>${escapeHTML(service.name)} (${escapeHTML(service.unit)})</span>
        <span>${service.pricePrefix ? escapeHTML(service.pricePrefix) : ""}${formatPrice(service.price)} + 18% GST</span>
      </div>
    `;
  } else {
    summary.innerHTML = `
      <div class="gst-summary-row">
        <span>${escapeHTML(service.name)} (${escapeHTML(service.unit)})</span>
        <span>${formatPrice(service.price)}</span>
      </div>
    `;
  }
}

// Rendering: Products (no star ratings or review counts)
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

// Cart Logic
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
      <div class="empty-state" style="margin-top: 20px;">
        <p style="margin: 0 0 10px; font-weight: 700; color: var(--pine);">Your delivery cart is empty</p>
        <p style="margin: 0 0 16px; font-size: 14px;">Free doorstep delivery on pet food &amp; accessories orders of ₹1,500+.</p>
        <a href="#shop" class="btn btn-primary btn-sm" id="cart-browse-shop-btn">Browse Shop</a>
      </div>
    `;
    const browseBtn = document.getElementById("cart-browse-shop-btn");
    if (browseBtn) browseBtn.addEventListener("click", closeAllOverlays);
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

// Product Detail Modal (no star ratings or review counts)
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
    <div style="margin-bottom: 6px;">
      <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #b87914;">${escapeHTML(product.category)} &middot; ${escapeHTML(product.pet)}</span>
    </div>
    <p style="margin: 8px 0 14px; color: var(--muted); font-size: 15px;">${escapeHTML(product.description)}</p>
    <strong style="font-size: 13.5px; color: var(--pine);">Select size / pack:</strong>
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
      Add to Cart &mdash; ${formatPrice(variant.price)}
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
        <p style="margin: 0 0 8px; font-weight: 700; color: var(--pine);">No bookings saved yet</p>
        <p style="margin: 0 0 16px; font-size: 14px;">Book a ₹199 trial walk, monthly plan, doorstep grooming, training, or home-style boarding.</p>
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
  syncInstallButtons();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Silent fallback if opened from file:// or inline preview
    });
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredInstallPrompt = event;
    syncInstallButtons();
  });

  window.addEventListener("appinstalled", () => {
    state.deferredInstallPrompt = null;
    syncInstallButtons();
    showToast("EverLove PetCo. installed on your device!");
  });

  window.matchMedia("(display-mode: standalone)").addEventListener("change", syncInstallButtons);
}

async function handleInstallClick() {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    const result = await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    if (result.outcome === "accepted") {
      syncInstallButtons();
      showToast("Installing EverLove PetCo.…");
    }
    return;
  }
  openOverlay("install-modal");
}

function handleShortcutParams() {
  const params = new URLSearchParams(window.location.search);
  const action = params.get("action");
  if (action === "book-walk") {
    openBookingModal("trial-walk");
  } else if (action === "shop") {
    window.location.hash = "#shop";
  } else if (action === "whatsapp") {
    window.location.href = getWhatsAppUrl(
      `Hi ${SHOP_CONFIG.brandName}! I'd like to inquire about your doorstep pet services in ${SHOP_CONFIG.location}.`
    );
  }
}

// Init & Event Wiring
function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());

  // Sync social & WhatsApp links from SHOP_CONFIG
  const footerWa = document.getElementById("footer-whatsapp-link");
  if (footerWa) {
    footerWa.href = getWhatsAppUrl(
      `Hi ${SHOP_CONFIG.brandName}! I'd like to inquire about your doorstep pet services in ${SHOP_CONFIG.location}.`
    );
  }
  const igLink = document.getElementById("footer-instagram-link");
  if (igLink && SHOP_CONFIG.instagramUrl) igLink.href = SHOP_CONFIG.instagramUrl;
  const ytLink = document.getElementById("footer-youtube-link");
  if (ytLink && SHOP_CONFIG.youtubeUrl) ytLink.href = SHOP_CONFIG.youtubeUrl;

  syncOfflineBanner();
  window.addEventListener("online", syncOfflineBanner);
  window.addEventListener("offline", syncOfflineBanner);

  setupPhotoPlaceholders();
  renderServices();
  renderProducts();
  renderCart();
  updateBookingsBadges();
  setupPWA();
  syncViewFromHash();
  window.addEventListener("hashchange", syncViewFromHash);
  handleShortcutParams();

  // Hero booking form button
  const heroFormBtn = document.getElementById("hero-book-form-btn");
  if (heroFormBtn) {
    heroFormBtn.addEventListener("click", () => openBookingModal("trial-walk"));
  }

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
    if (btn.dataset.serviceAction === "book") {
      openBookingModal(btn.dataset.serviceId);
    }
  });

  // Booking service dropdown updates GST summary
  document.getElementById("book-service").addEventListener("change", updateBookingPriceSummary);

  // Category chips (shop)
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
    const area = document.getElementById("delivery-area").value.trim() || "Patna, Bihar";
    const note = document.getElementById("order-note").value.trim();
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const delivery = subtotal >= SHOP_CONFIG.freeDeliveryThreshold ? 0 : SHOP_CONFIG.deliveryFee;
    const total = subtotal + delivery;
    const billId = generateBillId();
    const date = formatBillDate();

    const lines = [
      `🧾 ${SHOP_CONFIG.brandName.toUpperCase()} — Order / Bill`,
      `(A unit of ${SHOP_CONFIG.enterpriseName})`,
      `Bill ID: ${billId}`,
      `Date: ${date}`,
      "",
      ...state.cart.map(
        (i) => `• ${i.name} (${i.variantLabel}) x${i.qty} = ${formatPrice(i.price * i.qty)}`
      ),
      "",
      `Subtotal: ${formatPrice(subtotal)}`,
      `Doorstep Delivery: ${delivery === 0 ? "FREE" : formatPrice(delivery)}`,
      `Total Payable: ${formatPrice(total)}`,
      "",
      `Customer: ${customerName}`,
      `Area: ${area}`,
      `Payment: Free UPI (₹0 fee)`,
    ];
    if (note) lines.push(`Note: ${note}`);
    if (SHOP_CONFIG.upiId) lines.push(`UPI ID: ${SHOP_CONFIG.upiId}`);
    lines.push("", "(Please share payment screenshot here once paid!)");

    openBillModal({
      billId,
      date,
      typeLabel: "Order Bill",
      customerName,
      area,
      upiAmount: total,
      items: state.cart.map((i) => ({
        name: i.name,
        meta: i.variantLabel,
        qty: String(i.qty),
        amountText: formatPrice(i.price * i.qty),
      })),
      totals: [
        { label: "Subtotal", value: formatPrice(subtotal) },
        { label: "Doorstep Delivery", value: delivery === 0 ? "FREE" : formatPrice(delivery) },
        { label: "Total Payable", value: formatPrice(total), grand: true },
      ],
      whatsappText: lines.join("\n"),
    });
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
    const billId = generateBillId();
    const billDate = formatBillDate();
    const prefix = service.pricePrefix ? service.pricePrefix : "";
    const priceText = service.gstApplicable
      ? `${prefix}${formatPrice(service.price)} ${service.unit} + 18% GST`
      : `${prefix}${formatPrice(service.price)} (${service.unit})`;

    const booking = {
      id: Date.now(),
      billId,
      serviceName: service.name,
      basePrice: service.price,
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

    const lines = [
      `🧾 ${SHOP_CONFIG.brandName.toUpperCase()} — Service Booking Bill`,
      `(A unit of ${SHOP_CONFIG.enterpriseName})`,
      `Bill ID: ${billId}`,
      `Date: ${billDate}`,
      "",
      `• Service: ${booking.serviceName}`,
      `• Pricing: ${priceText}`,
      `• Website Offer: ${SHOP_CONFIG.websiteOffer}`,
      `• Pet: ${booking.petName} (${booking.breed})`,
      `• Start Date: ${booking.date}`,
      `• Slot: ${booking.time}`,
      "",
      `Customer: ${booking.owner}`,
      `Area: ${booking.address}`,
      `Payment: Free UPI (₹0 fee)`,
    ];
    if (SHOP_CONFIG.upiId) lines.push(`UPI ID: ${SHOP_CONFIG.upiId}`);
    lines.push("", "(Please share payment screenshot here once confirmed!)");

    openBillModal({
      billId,
      date: billDate,
      typeLabel: "Booking Bill",
      customerName: booking.owner,
      area: booking.address,
      petInfo: `${booking.petName} (${booking.breed})`,
      slotInfo: `${booking.date} | ${booking.time}`,
      upiAmount: service.gstApplicable ? 0 : service.price,
      items: [
        {
          name: booking.serviceName,
          meta: service.gstApplicable ? `${service.unit} · + 18% GST` : service.unit,
          qty: "1",
          amountText: `${prefix}${formatPrice(service.price)}${service.gstApplicable ? " + GST" : ""}`,
        },
      ],
      totals: [
        { label: "Website Booking Offer", value: SHOP_CONFIG.websiteOffer },
        { label: service.gstApplicable ? "Base Rate (+ 18% GST applicable)" : "Total Payable", value: priceText, grand: true },
      ],
      whatsappText: lines.join("\n"),
    });
    showToast(`Bill ${billId} created for ${booking.petName}!`);
  });

  // Install button
  ["install-app-btn", "footer-install-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", handleInstallClick);
  });

  // Closing overlays
  document.getElementById("backdrop").addEventListener("click", closeAllOverlays);
  document.querySelectorAll("[data-close-all]").forEach((btn) => {
    btn.addEventListener("click", closeAllOverlays);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllOverlays();
  });

  // Highlight active bottom nav item on scroll when on home view
  const navLinks = document.querySelectorAll(".bottom-nav a[data-nav]");
  const homeSections = ["home", "services"].map((id) => document.getElementById(id));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (document.body.classList.contains("view-shop")) return;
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
    homeSections.forEach((s) => s && observer.observe(s));
  }
}

document.addEventListener("DOMContentLoaded", init);
