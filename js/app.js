/**
 * CHAUDHARY SAAB Fast Food & BarBQ - Interactive 3D Menu & WhatsApp Ordering App
 */
(function () {
  "use strict";

  // ---------- State ----------
  const state = {
    activeCategory: "all",
    searchQuery: "",
    selectedCardVariants: {}, // { [itemId]: variantIndex }
    cart: loadCart(),
    orderType: "Dine-In",
    whatsappNumber: RESTAURANT_CONFIG.whatsappNumbers[0].intl,
    modalItem: null,
    modalVariantIdx: 0,
    modalSpice: "",
    modalQty: 1,
    rotX: 0,
    rotY: 0
  };

  // ---------- DOM Elements ----------
  const el = {
    prog: document.getElementById("prog"),
    floaters: document.getElementById("floaters"),
    ring: document.getElementById("ring"),
    tbadgeText: document.getElementById("tbadge-text"),
    search: document.getElementById("search"),
    clearSearch: document.getElementById("clear-search"),
    tabs: document.getElementById("tabs"),
    grid: document.getElementById("grid"),
    count: document.getElementById("count"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    navCartCount: document.getElementById("nav-cart-count"),
    navOrderBtn: document.getElementById("nav-order-btn"),
    fab: document.getElementById("fab"),
    fabText: document.getElementById("fab-text"),
    // Modal
    dishModal: document.getElementById("dishModal"),
    mClose: document.getElementById("m-close"),
    plateStage: document.getElementById("plateStage"),
    mPlate: document.getElementById("m-plate"),
    mImg: document.getElementById("m-img"),
    mBadge: document.getElementById("m-badge"),
    mCat: document.getElementById("m-cat"),
    mTitle: document.getElementById("m-title"),
    mDesc: document.getElementById("m-desc"),
    mIng: document.getElementById("m-ing"),
    mHow: document.getElementById("m-how"),
    mBest: document.getElementById("m-best"),
    mVariants: document.getElementById("m-variants"),
    mSpiceWrap: document.getElementById("m-spice-wrap"),
    mSpices: document.getElementById("m-spices"),
    mNote: document.getElementById("m-note"),
    mDec: document.getElementById("m-dec"),
    mInc: document.getElementById("m-inc"),
    mQty: document.getElementById("m-qty"),
    mAdd: document.getElementById("m-add"),
    mWaDirect: document.getElementById("m-wa-direct"),
    // Drawer
    cartDrawer: document.getElementById("cartDrawer"),
    dClose: document.getElementById("d-close"),
    dlist: document.getElementById("dlist"),
    quick: document.getElementById("quick"),
    bill: document.getElementById("bill"),
    dtot: document.getElementById("dtot"),
    otype: document.getElementById("otype"),
    dineinFields: document.getElementById("dinein-fields"),
    deliveryFields: document.getElementById("delivery-fields"),
    ctable: document.getElementById("ctable"),
    caddress: document.getElementById("caddress"),
    cname: document.getElementById("cname"),
    cphone: document.getElementById("cphone"),
    cnote: document.getElementById("cnote"),
    wanumToggle: document.getElementById("wanum-toggle"),
    csend: document.getElementById("csend"),
    // Toast & CTAs
    toastEl: document.getElementById("cartToast"),
    toastMsg: document.getElementById("toast-msg"),
    heroWaBtn: document.getElementById("hero-wa-btn"),
    stickyWaBtn: document.getElementById("sticky-wa-btn"),
    bannerWaBtn: document.getElementById("banner-wa-btn"),
    eventWaBtn: document.getElementById("event-wa-btn"),
    year: document.getElementById("year")
  };

  let bsToast = null;

  // ---------- Helpers ----------
  function formatRs(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK") + "/-";
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem("chaudhary_saab_cart_v1");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("chaudhary_saab_cart_v1", JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors
    }
  }

  function showToast(msg) {
    el.toastMsg.textContent = msg;
    if (window.bootstrap && window.bootstrap.Toast) {
      if (!bsToast) bsToast = new window.bootstrap.Toast(el.toastEl, { delay: 2100 });
      bsToast.show();
    }
  }

  function getItemById(id) {
    return MENU_ITEMS.find((i) => i.id === id);
  }

  function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  // ---------- Table Query Param (?table=N) ----------
  function initTableParam() {
    const params = new URLSearchParams(window.location.search);
    const tbl = params.get("table");
    if (tbl) {
      const clean = tbl.replace(/[^0-9a-zA-Z ]/g, "").trim();
      if (clean) {
        const label = /^\d+$/.test(clean) ? `Table ${clean}` : clean;
        el.tbadgeText.textContent = `You are at ${label}`;
        // Select matching option or add it
        const exists = Array.from(el.ctable.options).some((opt) => opt.value.toLowerCase() === label.toLowerCase());
        if (!exists) {
          const opt = document.createElement("option");
          opt.value = label;
          opt.textContent = label;
          el.ctable.insertBefore(opt, el.ctable.firstChild);
        }
        el.ctable.value = label;
      }
    }
  }

  // ---------- Hero Floating Bubbles & 3D Carousel ----------
  function initHeroVisuals() {
    const images = [
      "assets/food/pizza-classic.jpg",
      "assets/food/pizza-premium.jpg",
      "assets/food/pizza-4x1.jpg",
      "assets/food/wings-platter.jpg",
      "assets/food/pasta-baked.jpg",
      "assets/food/burger-deal.jpg",
      "assets/food/shawarma-roll.jpg",
      "assets/food/family-feast.jpg"
    ];

    const bubblePositions = [
      { top: "8%", left: "5%", size: 84, delay: "0s" },
      { top: "18%", right: "7%", size: 96, delay: "2s" },
      { top: "55%", left: "9%", size: 72, delay: "1s" },
      { top: "62%", right: "10%", size: 86, delay: "3s" },
      { top: "36%", left: "22%", size: 58, delay: "1.5s" },
      { top: "32%", right: "22%", size: 62, delay: "2.5s" }
    ];

    el.floaters.innerHTML = bubblePositions
      .map((pos, idx) => {
        const style = [
          `width:${pos.size}px`,
          `height:${pos.size}px`,
          pos.top ? `top:${pos.top}` : "",
          pos.left ? `left:${pos.left}` : "",
          pos.right ? `right:${pos.right}` : "",
          `animation-delay:${pos.delay}`
        ]
          .filter(Boolean)
          .join(";");
        return `<img class="floater-bubble" src="${images[idx % images.length]}" alt="" style="${style}" />`;
      })
      .join("");

    // 8 featured items for the 3D Spotlight Coverflow Showcase
    const ringIds = [
      "pp-chaudhary",
      "sp-4x1",
      "pp-crown",
      "wg-bbq",
      "ps-flemming",
      "deal-2",
      "deal-10",
      "deal-19"
    ];

    const showcaseItems = ringIds.map((id) => getItemById(id)).filter(Boolean);
    const total = showcaseItems.length;
    if (total === 0) return;

    let activeIdx = 0;
    let autoplayTimer = null;
    const dotsWrap = document.getElementById("showcase-dots");
    const prevBtn = document.getElementById("showcase-prev");
    const nextBtn = document.getElementById("showcase-next");
    const stageWrap = document.getElementById("stage");

    el.ring.innerHTML = showcaseItems
      .map((item, idx) => {
        const minPrice = item.variants[0]?.price || 0;
        return `
          <div class="showcase-card" data-idx="${idx}" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" />
            <div class="showcase-card-overlay">
              <div class="showcase-card-title">${item.name}</div>
              <div class="showcase-card-price">From ${formatRs(minPrice)}</div>
            </div>
          </div>
        `;
      })
      .join("");

    if (dotsWrap) {
      dotsWrap.innerHTML = showcaseItems
        .map((_, idx) => `<button type="button" class="showcase-dot" data-idx="${idx}" aria-label="Slide ${idx + 1}"></button>`)
        .join("");
    }

    const cards = Array.from(el.ring.querySelectorAll(".showcase-card"));
    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".showcase-dot")) : [];

    function layoutCoverflow() {
      const isMobile = window.innerWidth <= 576;
      const stepX = isMobile ? 105 : 155;

      cards.forEach((card, idx) => {
        let offset = idx - activeIdx;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const abs = Math.abs(offset);
        card.classList.toggle("is-center", offset === 0);

        if (abs > 2) {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          card.style.zIndex = "1";
          card.style.transform = `translate(-50%, -50%) translateX(${offset * stepX}px) scale(0.55)`;
          return;
        }

        const translateX = offset * stepX;
        const scale = offset === 0 ? 1.04 : abs === 1 ? 0.84 : 0.66;
        const rotateY = offset === 0 ? 0 : offset > 0 ? -24 : 24;
        const zIndex = 10 - abs * 2;
        const opacity = offset === 0 ? 1 : abs === 1 ? 0.88 : 0.55;

        card.style.opacity = String(opacity);
        card.style.pointerEvents = "auto";
        card.style.zIndex = String(zIndex);
        card.style.transform = `translate(-50%, -50%) translateX(${translateX}px) rotateY(${rotateY}deg) scale(${scale})`;
      });

      dots.forEach((d, idx) => d.classList.toggle("active", idx === activeIdx));
    }

    function goTo(idx) {
      activeIdx = ((idx % total) + total) % total;
      layoutCoverflow();
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(() => goTo(activeIdx + 1), 2800);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.idx);
        if (idx === activeIdx) {
          openDishModal(card.dataset.id);
        } else {
          goTo(idx);
          startAutoplay();
        }
      });
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.dataset.idx));
        startAutoplay();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goTo(activeIdx - 1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goTo(activeIdx + 1);
        startAutoplay();
      });
    }

    if (stageWrap) {
      stageWrap.addEventListener("mouseenter", stopAutoplay);
      stageWrap.addEventListener("mouseleave", startAutoplay);
    }

    window.addEventListener("resize", layoutCoverflow);
    layoutCoverflow();
    startAutoplay();
  }

  // ---------- Category Tabs ----------
  function renderTabs() {
    el.tabs.innerHTML = CATEGORIES.map((cat) => {
      const cnt =
        cat.id === "all"
          ? MENU_ITEMS.length
          : MENU_ITEMS.filter((i) => i.category === cat.id).length;
      const active = state.activeCategory === cat.id ? "active" : "";
      return `
        <button type="button" class="cat-tab ${active}" data-cat="${cat.id}">
          <span>${cat.label}</span>
          <span class="cnt">${cnt}</span>
        </button>
      `;
    }).join("");

    el.tabs.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.cat;
        renderTabs();
        renderMenuGrid();
      });
    });
  }

  // ---------- Menu Grid ----------
  function getFilteredItems() {
    const q = state.searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = state.activeCategory === "all" || item.category === state.activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q)
      );
    });
  }

  function renderMenuGrid() {
    const items = getFilteredItems();
    el.count.textContent = `${items.length} ${items.length === 1 ? "item" : "items"} shown`;

    if (items.length === 0) {
      el.grid.innerHTML = "";
      el.emptyState.classList.remove("d-none");
      return;
    }

    el.emptyState.classList.add("d-none");
    el.grid.innerHTML = items
      .map((item) => {
        const selectedIdx = state.selectedCardVariants[item.id] ?? 0;
        const activeVariant = item.variants[selectedIdx] || item.variants[0];

        // Count how many of this item (any variant) are in cart
        const inCartQty = state.cart
          .filter((c) => c.id === item.id)
          .reduce((s, c) => s + c.qty, 0);

        const variantPillsHtml =
          item.variants.length > 1
            ? `<div class="variant-pills">
                ${item.variants
                  .map(
                    (v, idx) => `
                  <button type="button" class="var-pill ${idx === selectedIdx ? "active" : ""}" data-id="${item.id}" data-vidx="${idx}">
                    ${v.label} ${v.price}
                  </button>
                `
                  )
                  .join("")}
              </div>`
            : `<div class="variant-pills">
                <span class="var-pill active" style="cursor:default;">${activeVariant.label}</span>
              </div>`;

        const actionBtnHtml =
          inCartQty > 0
            ? `<button type="button" class="btn-card-in-cart card-add-btn" data-id="${item.id}">
                ✓ ${inCartQty} • + Add
               </button>`
            : `<button type="button" class="btn-card-add card-add-btn" data-id="${item.id}">
                + Add
               </button>`;

        return `
          <div class="col">
            <div class="food-card">
              <div class="food-card-img-wrap open-modal-trigger" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" loading="lazy" />
                ${item.badge ? `<span class="food-badge">⭐ ${item.badge}</span>` : ""}
                <span class="view3d-pill"><i class="bi bi-box me-1"></i>3D View</span>
              </div>
              <div class="food-card-body">
                <div class="food-cat-label">${item.categoryLabel}</div>
                <div class="food-title open-modal-trigger" data-id="${item.id}">${item.name}</div>
                <p class="food-desc">${item.description}</p>
                ${variantPillsHtml}
                <div class="food-card-foot">
                  <div class="food-price">${formatRs(activeVariant.price)}</div>
                  ${actionBtnHtml}
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Bind events inside grid
    el.grid.querySelectorAll(".open-modal-trigger").forEach((node) => {
      node.addEventListener("click", () => openDishModal(node.dataset.id));
    });

    el.grid.querySelectorAll(".var-pill[data-vidx]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.selectedCardVariants[btn.dataset.id] = Number(btn.dataset.vidx);
        renderMenuGrid();
      });
    });

    el.grid.querySelectorAll(".card-add-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const item = getItemById(btn.dataset.id);
        if (!item) return;
        const vidx = state.selectedCardVariants[item.id] ?? 0;
        const variant = item.variants[vidx] || item.variants[0];
        addToCart({
          id: item.id,
          name: item.name,
          image: item.image,
          variantLabel: variant.label,
          price: variant.price,
          spice: item.defaultSpice || "",
          note: "",
          qty: 1
        });
      });
    });
  }

  // ---------- Cart Operations ----------
  function addToCart(entry) {
    const existing = state.cart.find(
      (c) =>
        c.id === entry.id &&
        c.variantLabel === entry.variantLabel &&
        c.spice === entry.spice &&
        (c.note || "") === (entry.note || "")
    );
    if (existing) {
      existing.qty += entry.qty;
    } else {
      state.cart.push({ ...entry });
    }
    saveCart();
    updateCartUI();
    renderMenuGrid();
    showToast(`Added ${entry.name} (${entry.variantLabel}) to order`);
  }

  function changeCartQty(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].qty += delta;
    if (state.cart[index].qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveCart();
    updateCartUI();
    renderMenuGrid();
  }

  function updateCartUI() {
    const count = getCartCount();
    const total = getCartTotal();
    el.navCartCount.textContent = count;
    el.dtot.textContent = formatRs(total);

    if (count > 0) {
      el.fab.classList.add("show");
      el.fabText.textContent = `View Order • ${count} ${count === 1 ? "item" : "items"} • ${formatRs(total)}`;
    } else {
      el.fab.classList.remove("show");
    }

    renderDrawerContent();
  }

  function renderDrawerContent() {
    if (state.cart.length === 0) {
      el.dlist.innerHTML = `
        <div class="text-center py-4 modal-info-block">
          <i class="bi bi-bag fs-1 text-gold d-block mb-2"></i>
          <div class="fw-bold text-cream mb-1">Your order list is empty</div>
          <div class="small text-muted-warm">Add pizzas, wings, pasta or deals from the menu or quick-add below.</div>
        </div>
      `;
    } else {
      el.dlist.innerHTML = state.cart
        .map((c, idx) => {
          const metaParts = [c.variantLabel, c.spice, c.note].filter(Boolean);
          return `
            <div class="cart-item-row">
              <img src="${c.image}" alt="${c.name}" class="cart-item-img" />
              <div class="flex-grow-1 min-w-0">
                <div class="fw-bold small text-cream text-truncate">${c.name}</div>
                <div class="text-muted-warm" style="font-size: 0.75rem;">${metaParts.join(" • ")}</div>
                <div class="text-gold-light fw-bold small mt-1">${formatRs(c.price * c.qty)}</div>
              </div>
              <div class="qty-box">
                <button type="button" class="cart-dec" data-idx="${idx}">−</button>
                <span class="small fw-bold px-1">${c.qty}</span>
                <button type="button" class="cart-inc" data-idx="${idx}">+</button>
              </div>
            </div>
          `;
        })
        .join("");

      el.dlist.querySelectorAll(".cart-dec").forEach((b) =>
        b.addEventListener("click", () => changeCartQty(Number(b.dataset.idx), -1))
      );
      el.dlist.querySelectorAll(".cart-inc").forEach((b) =>
        b.addEventListener("click", () => changeCartQty(Number(b.dataset.idx), 1))
      );
    }

    // Quick add strip
    el.quick.innerHTML = QUICK_ADD_IDS.map((id) => {
      const item = getItemById(id);
      if (!item) return "";
      const v = item.variants[0];
      return `
        <button type="button" class="quick-chip" data-id="${item.id}">
          + ${item.name.replace(/ \(.*\)/, "")} (${v.price})
        </button>
      `;
    }).join("");

    el.quick.querySelectorAll(".quick-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const item = getItemById(chip.dataset.id);
        if (!item) return;
        const v = item.variants[0];
        addToCart({
          id: item.id,
          name: item.name,
          image: item.image,
          variantLabel: v.label,
          price: v.price,
          spice: item.defaultSpice || "",
          note: "",
          qty: 1
        });
      });
    });

    // Bill breakdown
    const total = getCartTotal();
    const deliveryLine =
      state.orderType === "Home Delivery"
        ? `<div class="d-flex justify-content-between small text-warning mb-1"><span>Delivery Charges</span><span>Area Wise</span></div>`
        : "";
    el.bill.innerHTML = `
      <div class="d-flex justify-content-between small text-muted-warm mb-1">
        <span>Items (${getCartCount()})</span>
        <span>${formatRs(total)}</span>
      </div>
      ${deliveryLine}
      <div class="d-flex justify-content-between fw-bold text-gold-light border-top pt-2 mt-1" style="border-color: var(--line) !important;">
        <span>Total Bill</span>
        <span>${formatRs(total)}</span>
      </div>
    `;
  }

  // ---------- 3D Dish Modal ----------
  function openDishModal(itemId) {
    const item = getItemById(itemId);
    if (!item) return;

    state.modalItem = item;
    state.modalVariantIdx = state.selectedCardVariants[item.id] ?? 0;
    state.modalSpice = item.defaultSpice || "";
    state.modalQty = 1;
    state.rotX = 0;
    state.rotY = 0;
    el.mPlate.style.transform = "rotateX(0deg) rotateY(0deg)";

    el.mImg.src = item.image;
    el.mImg.alt = item.name;
    el.mCat.textContent = item.categoryLabel;
    el.mTitle.textContent = item.name;
    el.mDesc.textContent = item.description;
    el.mIng.textContent = item.ingredients;
    el.mHow.textContent = item.howMade;
    el.mBest.textContent = item.bestWith;
    el.mNote.value = "";
    el.mNote.placeholder = item.notePlaceholder || "Any flavour preference or instruction...";

    if (item.badge) {
      el.mBadge.textContent = `⭐ ${item.badge}`;
      el.mBadge.classList.remove("d-none");
    } else {
      el.mBadge.classList.add("d-none");
    }

    renderModalOptions();
    el.dishModal.classList.add("open");
    el.dishModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDishModal() {
    el.dishModal.classList.remove("open");
    el.dishModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderModalOptions() {
    const item = state.modalItem;
    if (!item) return;

    // Variants
    el.mVariants.innerHTML = item.variants
      .map(
        (v, idx) => `
      <button type="button" class="opt-btn ${idx === state.modalVariantIdx ? "active" : ""}" data-vidx="${idx}">
        ${v.label} &bull; Rs. ${v.price}/-
      </button>
    `
      )
      .join("");

    el.mVariants.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalVariantIdx = Number(btn.dataset.vidx);
        renderModalOptions();
      });
    });

    // Spices
    if (item.spiceOptions && item.spiceOptions.length > 0) {
      el.mSpiceWrap.classList.remove("d-none");
      el.mSpices.innerHTML = item.spiceOptions
        .map(
          (sp) => `
        <button type="button" class="opt-btn ${sp === state.modalSpice ? "active" : ""}" data-spice="${sp}">
          🌶️ ${sp}
        </button>
      `
        )
        .join("");

      el.mSpices.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.modalSpice = btn.dataset.spice;
          renderModalOptions();
        });
      });
    } else {
      el.mSpiceWrap.classList.add("d-none");
    }

    const chosenVariant = item.variants[state.modalVariantIdx] || item.variants[0];
    const lineTotal = chosenVariant.price * state.modalQty;
    el.mQty.textContent = state.modalQty;
    el.mAdd.innerHTML = `<i class="bi bi-cart-plus-fill me-1"></i> Add • ${formatRs(lineTotal)}`;
  }

  function init3DPlateDrag() {
    let dragging = false;
    let startX = 0;
    let startY = 0;

    el.plateStage.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      el.plateStage.setPointerCapture(e.pointerId);
    });

    el.plateStage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = e.clientX;
      startY = e.clientY;
      state.rotY += dx * 0.65;
      state.rotX = Math.max(-35, Math.min(35, state.rotX - dy * 0.45));
      el.mPlate.style.transform = `rotateX(${state.rotX}deg) rotateY(${state.rotY}deg)`;
    });

    const stop = () => {
      dragging = false;
    };
    el.plateStage.addEventListener("pointerup", stop);
    el.plateStage.addEventListener("pointercancel", stop);
  }

  // ---------- Drawer Open/Close ----------
  function openDrawer() {
    renderDrawerContent();
    el.cartDrawer.classList.add("open");
    el.cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    el.cartDrawer.classList.remove("open");
    el.cartDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // ---------- WhatsApp Message Builder ----------
  function buildWhatsAppOrderText(itemsList, meta) {
    const lines = [
      `*NEW ORDER - ${RESTAURANT_CONFIG.name} ${RESTAURANT_CONFIG.subtitle}*`,
      `📍 ${RESTAURANT_CONFIG.address}`,
      `--------------------------------`,
      `*Order Type:* ${meta.orderType}${meta.table ? ` (${meta.table})` : ""}`
    ];

    if (meta.address) lines.push(`*Delivery Address:* ${meta.address}`);
    if (meta.name) lines.push(`*Customer Name:* ${meta.name}`);
    if (meta.phone) lines.push(`*Phone:* ${meta.phone}`);
    if (meta.note) lines.push(`*Kitchen Note:* ${meta.note}`);

    lines.push(`--------------------------------`, `*Order Items:*`);

    let total = 0;
    itemsList.forEach((item, idx) => {
      const sub = item.price * item.qty;
      total += sub;
      const opts = [item.variantLabel, item.spice, item.note].filter(Boolean).join(" | ");
      lines.push(
        `${idx + 1}. *${item.name}* (${opts})`,
        `   Qty: ${item.qty} × Rs. ${item.price} = *Rs. ${sub.toLocaleString("en-PK")}/-*`
      );
    });

    lines.push(`--------------------------------`);
    if (meta.orderType === "Home Delivery") {
      lines.push(`*Delivery Charges:* Area Wise`);
    }
    lines.push(`*Total Payable:* Rs. ${total.toLocaleString("en-PK")}/-`);
    lines.push(`Please confirm my order. Thank you!`);

    return lines.join("\n");
  }

  function launchWhatsApp(phoneIntl, text) {
    const url = `https://wa.me/${phoneIntl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleSendCartOnWhatsApp(overridePhone) {
    if (state.cart.length === 0) {
      showToast("Please add at least one item to your order first.");
      openDrawer();
      return;
    }

    if (state.orderType === "Home Delivery" && !el.caddress.value.trim()) {
      el.caddress.focus();
      showToast("Please enter your delivery address.");
      return;
    }

    const msg = buildWhatsAppOrderText(state.cart, {
      orderType: state.orderType,
      table: state.orderType === "Dine-In" ? el.ctable.value : "",
      address: state.orderType === "Home Delivery" ? el.caddress.value.trim() : "",
      name: el.cname.value.trim(),
      phone: el.cphone.value.trim(),
      note: el.cnote.value.trim()
    });

    launchWhatsApp(overridePhone || state.whatsappNumber, msg);
  }

  function handleGlobalWhatsAppClick(preferredPhone) {
    if (state.cart.length > 0) {
      // Open drawer so user can confirm Dine-In/Delivery or send directly if already filled
      if (preferredPhone) {
        state.whatsappNumber = preferredPhone;
        el.wanumToggle.querySelectorAll("button").forEach((b) => {
          b.classList.toggle("active", b.dataset.num === preferredPhone);
        });
      }
      openDrawer();
      showToast("Review your order details and press Place Order on WhatsApp!");
    } else {
      const targetPhone = preferredPhone || state.whatsappNumber;
      const msg =
        `Assalam-o-Alaikum *${RESTAURANT_CONFIG.name} ${RESTAURANT_CONFIG.subtitle}*!\n` +
        `Main menu se order karna chahta/chahti hoon. Please assist.`;
      launchWhatsApp(targetPhone, msg);
    }
  }

  // ---------- Bind Events ----------
  function bindEvents() {
    // Scroll progress bar
    window.addEventListener("scroll", () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      el.prog.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    });

    // Search
    el.search.addEventListener("input", () => {
      state.searchQuery = el.search.value;
      el.clearSearch.style.display = state.searchQuery ? "block" : "none";
      renderMenuGrid();
    });

    el.clearSearch.addEventListener("click", () => {
      el.search.value = "";
      state.searchQuery = "";
      el.clearSearch.style.display = "none";
      renderMenuGrid();
    });

    el.resetFiltersBtn.addEventListener("click", () => {
      state.activeCategory = "all";
      state.searchQuery = "";
      el.search.value = "";
      el.clearSearch.style.display = "none";
      renderTabs();
      renderMenuGrid();
    });

    // Featured Deals quick add buttons
    document.querySelectorAll(".quick-deal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = getItemById(btn.dataset.id);
        if (!item) return;
        const v = item.variants[0];
        addToCart({
          id: item.id,
          name: item.name,
          image: item.image,
          variantLabel: v.label,
          price: v.price,
          spice: item.defaultSpice || "",
          note: "",
          qty: 1
        });
      });
    });

    // Modal controls
    el.mClose.addEventListener("click", closeDishModal);
    el.dishModal.addEventListener("click", (e) => {
      if (e.target === el.dishModal) closeDishModal();
    });
    el.mDec.addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty--;
        renderModalOptions();
      }
    });
    el.mInc.addEventListener("click", () => {
      state.modalQty++;
      renderModalOptions();
    });

    el.mAdd.addEventListener("click", () => {
      const item = state.modalItem;
      if (!item) return;
      const v = item.variants[state.modalVariantIdx] || item.variants[0];
      addToCart({
        id: item.id,
        name: item.name,
        image: item.image,
        variantLabel: v.label,
        price: v.price,
        spice: state.modalSpice,
        note: el.mNote.value.trim(),
        qty: state.modalQty
      });
      closeDishModal();
    });

    el.mWaDirect.addEventListener("click", () => {
      const item = state.modalItem;
      if (!item) return;
      const v = item.variants[state.modalVariantIdx] || item.variants[0];
      const singleEntry = {
        id: item.id,
        name: item.name,
        variantLabel: v.label,
        price: v.price,
        spice: state.modalSpice,
        note: el.mNote.value.trim(),
        qty: state.modalQty
      };
      const msg = buildWhatsAppOrderText([singleEntry], {
        orderType: state.orderType,
        table: state.orderType === "Dine-In" ? el.ctable.value : "",
        address: el.caddress.value.trim(),
        name: el.cname.value.trim(),
        phone: el.cphone.value.trim(),
        note: ""
      });
      launchWhatsApp(state.whatsappNumber, msg);
    });

    // Drawer open/close
    el.navOrderBtn.addEventListener("click", openDrawer);
    el.fab.addEventListener("click", openDrawer);
    el.dClose.addEventListener("click", closeDrawer);
    el.cartDrawer.addEventListener("click", (e) => {
      if (e.target === el.cartDrawer) closeDrawer();
    });

    // Order type toggle
    el.otype.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.otype.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.orderType = btn.dataset.type;
        el.dineinFields.classList.toggle("d-none", state.orderType !== "Dine-In");
        el.deliveryFields.classList.toggle("d-none", state.orderType !== "Home Delivery");
        renderDrawerContent();
      });
    });

    // WhatsApp number toggle
    el.wanumToggle.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.wanumToggle.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.whatsappNumber = btn.dataset.num;
      });
    });

    // Place order via WhatsApp
    el.csend.addEventListener("click", () => handleSendCartOnWhatsApp());

    // Global WhatsApp buttons
    el.heroWaBtn.addEventListener("click", () => handleGlobalWhatsAppClick());
    el.stickyWaBtn.addEventListener("click", () => handleGlobalWhatsAppClick());
    if (el.bannerWaBtn) el.bannerWaBtn.addEventListener("click", () => handleGlobalWhatsAppClick());

    document.querySelectorAll(".contact-wa-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleGlobalWhatsAppClick(btn.dataset.num));
    });

    if (el.eventWaBtn) el.eventWaBtn.addEventListener("click", () => {
      const msg =
        `Assalam-o-Alaikum *${RESTAURANT_CONFIG.name} ${RESTAURANT_CONFIG.subtitle}*!\n` +
        `Mujhe Party / Bulk Order booking ke baray mein maloomat chahiye:\n` +
        `- Event Type: (Birthday / Family / Friends)\n` +
        `- Number of Guests:\n` +
        `- Date & Time:`;
      launchWhatsApp(state.whatsappNumber, msg);
    });

    // 5-tile mosaic category jump
    document.querySelectorAll(".mosaic-tile[data-jump-cat]").forEach((tile) => {
      tile.addEventListener("click", () => {
        state.activeCategory = tile.dataset.jumpCat;
        renderTabs();
        renderMenuGrid();
        document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Escape key closes modal/drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDishModal();
        closeDrawer();
      }
    });

    // Auto-collapse mobile navbar when a link is clicked
    document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        const navCollapse = document.getElementById("mainNav");
        if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
          window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  // ---------- Init ----------
  function init() {
    if (el.year) el.year.textContent = new Date().getFullYear();
    initTableParam();
    initHeroVisuals();
    renderTabs();
    renderMenuGrid();
    init3DPlateDrag();
    bindEvents();
    updateCartUI();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
