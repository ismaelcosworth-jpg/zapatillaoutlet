(function () {
  'use strict';

  const SHIPPING_THRESHOLD = 60;
  const MAX_QTY = 10;
  const CART_KEY = 'zapatillaoutlet_cart_v1';

  const PRODUCTS = [
    {
      id: 'air-max-runner-90',
      name: 'Air Max Runner 90',
      brand: 'Nike',
      category: 'running',
      price: 89.99,
      oldPrice: 129.99,
      rating: 4.8,
      reviews: 214,
      tag: 'Top ventas',
      sizes: [39, 40, 41, 42, 43, 44, 45],
      colors: {
        upper: '#f5f5f4',
        accent: '#ff5a36',
        sole: '#ffffff',
        detail: '#1f2937',
        lace: '#ffffff',
        bg: 'linear-gradient(150deg, #ffe4d6, #fff6ef)'
      }
    },
    {
      id: 'ultraboost-light',
      name: 'Ultraboost Light',
      brand: 'adidas',
      category: 'running',
      price: 119.99,
      oldPrice: 180,
      rating: 4.7,
      reviews: 168,
      sizes: [40, 41, 42, 43, 44, 45],
      colors: {
        upper: '#233044',
        accent: '#ffc94d',
        sole: '#ffffff',
        detail: '#0f172a',
        lace: '#e2e8f0',
        bg: 'linear-gradient(150deg, #dbe7ff, #f2f6ff)'
      }
    },
    {
      id: 'chuck-70-high',
      name: 'Chuck 70 High',
      brand: 'Converse',
      category: 'casual',
      price: 59.99,
      oldPrice: 85,
      rating: 4.6,
      reviews: 302,
      tag: 'Clásico',
      sizes: [38, 39, 40, 41, 42, 43, 44],
      colors: {
        upper: '#15181f',
        accent: '#f8fafc',
        sole: '#fffaf0',
        detail: '#334155',
        lace: '#f8fafc',
        bg: 'linear-gradient(150deg, #e8e4dc, #fbf8f1)'
      }
    },
    {
      id: 'old-skool',
      name: 'Old Skool Classic',
      brand: 'Vans',
      category: 'casual',
      price: 49.99,
      oldPrice: 70,
      rating: 4.5,
      reviews: 189,
      sizes: [39, 40, 41, 42, 43, 44],
      colors: {
        upper: '#1e3a8a',
        accent: '#f8fafc',
        sole: '#ffffff',
        detail: '#172554',
        lace: '#ffffff',
        bg: 'linear-gradient(150deg, #d6e4ff, #eef3ff)'
      }
    },
    {
      id: 'gel-kayano-30',
      name: 'Gel-Kayano 30',
      brand: 'Asics',
      category: 'running',
      price: 134.99,
      oldPrice: 190,
      rating: 4.9,
      reviews: 96,
      tag: 'Mejor valorada',
      sizes: [40, 41, 42, 43, 44, 45, 46],
      colors: {
        upper: '#eef2f7',
        accent: '#2563eb',
        sole: '#ffffff',
        detail: '#60a5fa',
        lace: '#93c5fd',
        bg: 'linear-gradient(150deg, #d8efff, #f0f8ff)'
      }
    },
    {
      id: 'nb-574',
      name: '574 Core',
      brand: 'New Balance',
      category: 'casual',
      price: 69.99,
      oldPrice: 100,
      rating: 4.6,
      reviews: 145,
      sizes: [38, 39, 40, 41, 42, 43, 44, 45],
      colors: {
        upper: '#8a94a3',
        accent: '#f97316',
        sole: '#ffffff',
        detail: '#334155',
        lace: '#e2e8f0',
        bg: 'linear-gradient(150deg, #e7e9ee, #f7f8fa)'
      }
    },
    {
      id: 'classic-leather',
      name: 'Classic Leather',
      brand: 'Reebok',
      category: 'casual',
      price: 54.99,
      oldPrice: 90,
      rating: 4.4,
      reviews: 77,
      sizes: [39, 40, 41, 42, 43, 44],
      colors: {
        upper: '#fff7ed',
        accent: '#dc2626',
        sole: '#ffffff',
        detail: '#f59e0b',
        lace: '#ffffff',
        bg: 'linear-gradient(150deg, #ffe9c7, #fff8ec)'
      }
    },
    {
      id: 'suede-classic',
      name: 'Suede Classic',
      brand: 'Puma',
      category: 'casual',
      price: 44.99,
      oldPrice: 80,
      rating: 4.3,
      reviews: 121,
      tag: 'Chollo',
      sizes: [38, 39, 40, 41, 42, 43, 44],
      colors: {
        upper: '#b91c1c',
        accent: '#ffffff',
        sole: '#ffffff',
        detail: '#7f1d1d',
        lace: '#ffffff',
        bg: 'linear-gradient(150deg, #ffd9d9, #fff1f1)'
      }
    },
    {
      id: 'jordan-1-mid',
      name: 'Air Jordan 1 Mid',
      brand: 'Nike',
      category: 'basket',
      price: 109.99,
      oldPrice: 140,
      rating: 4.8,
      reviews: 233,
      sizes: [40, 41, 42, 43, 44, 45],
      colors: {
        upper: '#dc2626',
        accent: '#111827',
        sole: '#ffffff',
        detail: '#111827',
        lace: '#ffffff',
        bg: 'linear-gradient(150deg, #ffd6d6, #fff0ef)'
      }
    },
    {
      id: 'dunk-low',
      name: 'Dunk Low Retro',
      brand: 'Nike',
      category: 'basket',
      price: 94.99,
      oldPrice: 119.99,
      rating: 4.7,
      reviews: 154,
      sizes: [39, 40, 41, 42, 43, 44],
      colors: {
        upper: '#fef3c7',
        accent: '#1d4ed8',
        sole: '#ffffff',
        detail: '#1d4ed8',
        lace: '#ffffff',
        bg: 'linear-gradient(150deg, #ffefc2, #fff9e8)'
      }
    },
    {
      id: 'forum-low',
      name: 'Forum Low',
      brand: 'adidas',
      category: 'casual',
      price: 64.99,
      oldPrice: 110,
      rating: 4.5,
      reviews: 88,
      sizes: [39, 40, 41, 42, 43, 44, 45],
      colors: {
        upper: '#f8fafc',
        accent: '#16a34a',
        sole: '#fefce8',
        detail: '#14532d',
        lace: '#ffffff',
        bg: 'linear-gradient(150deg, #d9f7e3, #f2fdf6)'
      }
    },
    {
      id: 'samba-og',
      name: 'Samba OG',
      brand: 'adidas',
      category: 'casual',
      price: 99.99,
      oldPrice: 120,
      rating: 4.7,
      reviews: 276,
      tag: 'Trending',
      sizes: [38, 39, 40, 41, 42, 43, 44],
      colors: {
        upper: '#111827',
        accent: '#f8fafc',
        sole: '#f5e9d0',
        detail: '#374151',
        lace: '#f8fafc',
        bg: 'linear-gradient(150deg, #e2e8f0, #f6f7f9)'
      }
    },
    {
      id: 'nb-9060',
      name: '9060 Sea Salt',
      brand: 'New Balance',
      category: 'running',
      price: 129.99,
      oldPrice: 170,
      rating: 4.6,
      reviews: 64,
      sizes: [40, 41, 42, 43, 44, 45],
      colors: {
        upper: '#cbd5e1',
        accent: '#0ea5e9',
        sole: '#ffffff',
        detail: '#475569',
        lace: '#f1f5f9',
        bg: 'linear-gradient(150deg, #d6ecfb, #f2f9ff)'
      }
    }
  ];

  const HERO_SNEAKER = {
    upper: '#f8fafc',
    accent: '#ff5a36',
    sole: '#ffffff',
    detail: '#1f2937',
    lace: '#ffffff'
  };

  const money = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

  const state = {
    category: 'all',
    query: '',
    sort: 'relevance',
    cart: loadCart()
  };

  const els = {
    productGrid: document.getElementById('productGrid'),
    emptyState: document.getElementById('emptyState'),
    resultCount: document.getElementById('resultCount'),
    categoryChips: document.getElementById('categoryChips'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    clearFilters: document.getElementById('clearFilters'),
    heroArt: document.getElementById('heroArt'),
    header: document.getElementById('siteHeader'),
    menuToggle: document.getElementById('menuToggle'),
    mainNav: document.getElementById('mainNav'),
    openCart: document.getElementById('openCart'),
    cartBadge: document.getElementById('cartBadge'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.getElementById('closeCart'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartEmptyBtn: document.getElementById('cartEmptyBtn'),
    cartCountPill: document.getElementById('cartCountPill'),
    shipText: document.getElementById('shipText'),
    shipFill: document.getElementById('shipFill'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    newsletterForm: document.getElementById('newsletterForm'),
    newsletterEmail: document.getElementById('newsletterEmail'),
    toast: document.getElementById('toast'),
    year: document.getElementById('year')
  };

  let toastTimer = null;

  function fmt(value) {
    return money.format(value);
  }

  function normalize(text) {
    return String(text)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function getProduct(id) {
    return PRODUCTS.find(function (product) {
      return product.id === id;
    });
  }

  function discountPct(product) {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round((1 - product.price / product.oldPrice) * 100);
  }

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      const clean = [];
      raw.forEach(function (item) {
        if (!item || typeof item !== 'object') return;
        const product = getProduct(item.id);
        const size = Number(item.size);
        const qty = Math.min(Math.max(parseInt(item.qty, 10) || 0, 0), MAX_QTY);
        if (!product || !product.sizes.includes(size) || qty <= 0) return;
        const existing = clean.find(function (entry) {
          return entry.id === product.id && entry.size === size;
        });
        if (existing) {
          existing.qty = Math.min(existing.qty + qty, MAX_QTY);
        } else {
          clean.push({ id: product.id, size: size, qty: qty });
        }
      });
      return clean;
    } catch (error) {
      return [];
    }
  }

  function persistCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch (error) {
      return;
    }
  }

  function sneakerSVG(c) {
    return (
      '<svg class="sneaker" viewBox="0 0 400 220" aria-hidden="true" focusable="false">' +
      '<ellipse cx="202" cy="196" rx="152" ry="10" fill="rgba(15,17,21,.14)"/>' +
      '<path d="M40 150 C40 176 60 188 92 188 L318 188 C350 188 370 170 370 148 C370 140 362 136 350 136 L58 136 C46 136 40 142 40 150 Z" fill="' + c.sole + '"/>' +
      '<path d="M46 170 C110 178 290 178 364 158" fill="none" stroke="rgba(15,17,21,.16)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M58 136 C58 106 84 94 114 90 L158 84 C178 60 212 50 246 58 L294 72 C338 84 362 112 370 136 Z" fill="' + c.upper + '"/>' +
      '<path d="M296 136 C306 104 340 96 366 118 C368 124 370 130 370 136 Z" fill="' + c.detail + '" opacity=".9"/>' +
      '<path d="M58 136 C58 110 74 96 98 92 L110 106 L104 136 Z" fill="' + c.detail + '" opacity=".55"/>' +
      '<path d="M150 86 C170 58 206 48 242 56 L234 70 C208 65 186 74 172 94 Z" fill="rgba(15,17,21,.32)"/>' +
      '<path d="M92 132 C146 128 208 110 254 84 C264 78 272 86 262 94 C216 124 158 138 96 142 Z" fill="' + c.accent + '"/>' +
      '<path d="M204 68 L226 83 M216 70 L240 87 M228 75 L252 93 M240 82 L262 99" fill="none" stroke="' + (c.lace || '#ffffff') + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M70 98 L88 96 L90 105 L72 107 Z" fill="' + c.accent + '" opacity=".9"/>' +
      '</svg>'
    );
  }

  function productCard(product) {
    const disc = discountPct(product);
    const options = product.sizes
      .map(function (size) {
        return '<option value="' + size + '">' + size + '</option>';
      })
      .join('');

    return (
      '<article class="card" data-id="' + product.id + '">' +
        '<div class="card-media" style="background:' + product.colors.bg + '">' +
          (disc > 0 ? '<span class="badge">−' + disc + ' %</span>' : '') +
          (product.tag ? '<span class="badge badge-tag">' + product.tag + '</span>' : '') +
          sneakerSVG(product.colors) +
        '</div>' +
        '<div class="card-body">' +
          '<span class="card-brand">' + product.brand + '</span>' +
          '<h3 class="card-name">' + product.name + '</h3>' +
          '<div class="card-rating"><span class="star" aria-hidden="true">★</span>' + product.rating.toFixed(1).replace('.', ',') + ' <span>(' + product.reviews + ')</span></div>' +
          '<div class="price-row">' +
            '<span class="price-now">' + fmt(product.price) + '</span>' +
            (product.oldPrice ? '<s class="price-old">' + fmt(product.oldPrice) + '</s>' : '') +
            (disc > 0 ? '<span class="price-save">−' + disc + ' %</span>' : '') +
          '</div>' +
          '<div class="card-actions">' +
            '<select class="size-select" aria-label="Elegir talla de ' + product.name + '">' + options + '</select>' +
            '<button class="btn btn-dark add-btn" type="button">Añadir</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function getVisibleProducts() {
    const query = normalize(state.query);
    let list = PRODUCTS.filter(function (product) {
      return state.category === 'all' || product.category === state.category;
    });

    if (query) {
      list = list.filter(function (product) {
        return normalize(product.brand + ' ' + product.name + ' ' + product.category).includes(query);
      });
    }

    list = list.slice();

    if (state.sort === 'price-asc') {
      list.sort(function (a, b) { return a.price - b.price; });
    } else if (state.sort === 'price-desc') {
      list.sort(function (a, b) { return b.price - a.price; });
    } else if (state.sort === 'discount') {
      list.sort(function (a, b) { return discountPct(b) - discountPct(a); });
    } else if (state.sort === 'rating') {
      list.sort(function (a, b) { return b.rating - a.rating || b.reviews - a.reviews; });
    }

    return list;
  }

  function renderProducts() {
    const list = getVisibleProducts();
    els.productGrid.innerHTML = list.map(productCard).join('');
    els.productGrid.hidden = list.length === 0;
    els.emptyState.hidden = list.length !== 0;

    if (list.length === 0) {
      els.resultCount.textContent = 'Sin resultados para tu búsqueda';
    } else {
      els.resultCount.textContent = 'Mostrando ' + list.length + ' ' + (list.length === 1 ? 'zapatilla' : 'zapatillas');
    }
  }

  function setCategory(category) {
    state.category = category;
    els.categoryChips.querySelectorAll('.chip').forEach(function (chip) {
      const active = chip.dataset.category === category;
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function pulseBadge() {
    els.cartBadge.classList.remove('pulse');
    void els.cartBadge.offsetWidth;
    els.cartBadge.classList.add('pulse');
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('show');
    }, 2800);
  }

  function getCartTotals() {
    let count = 0;
    let subtotal = 0;
    state.cart.forEach(function (item) {
      const product = getProduct(item.id);
      if (!product) return;
      count += item.qty;
      subtotal += product.price * item.qty;
    });
    return { count: count, subtotal: subtotal };
  }

  function updateCartUI() {
    const totals = getCartTotals();
    const empty = state.cart.length === 0;

    els.cartBadge.textContent = String(totals.count);
    els.cartBadge.hidden = totals.count === 0;
    els.cartCountPill.textContent = totals.count + ' ' + (totals.count === 1 ? 'artículo' : 'artículos');
    els.cartSubtotal.textContent = fmt(totals.subtotal);
    els.checkoutBtn.disabled = empty;
    els.cartEmpty.hidden = !empty;
    els.cartItems.hidden = empty;

    els.cartItems.innerHTML = state.cart
      .map(function (item) {
        const product = getProduct(item.id);
        if (!product) return '';
        return (
          '<li class="cart-item">' +
            '<div class="ci-thumb" style="background:' + product.colors.bg + '">' + sneakerSVG(product.colors) + '</div>' +
            '<div class="ci-info">' +
              '<strong>' + product.name + '</strong>' +
              '<span class="ci-meta">' + product.brand + ' · Talla ' + item.size + '</span>' +
              '<div class="ci-qty">' +
                '<button type="button" data-action="dec" data-id="' + product.id + '" data-size="' + item.size + '" aria-label="Quitar una unidad">−</button>' +
                '<span>' + item.qty + '</span>' +
                '<button type="button" data-action="inc" data-id="' + product.id + '" data-size="' + item.size + '" aria-label="Añadir una unidad">+</button>' +
              '</div>' +
            '</div>' +
            '<div class="ci-right">' +
              '<span class="ci-price">' + fmt(product.price * item.qty) + '</span>' +
              '<button type="button" class="ci-remove" data-action="remove" data-id="' + product.id + '" data-size="' + item.size + '">Quitar</button>' +
            '</div>' +
          '</li>'
        );
      })
      .join('');

    const remaining = Math.max(SHIPPING_THRESHOLD - totals.subtotal, 0);
    const freeShipping = totals.count > 0 && remaining <= 0;
    els.shipText.classList.toggle('done', freeShipping);

    if (totals.count === 0) {
      els.shipText.innerHTML = 'Envío gratis a partir de <strong>' + fmt(SHIPPING_THRESHOLD) + '</strong>';
      els.shipFill.style.width = '0%';
      els.shipFill.classList.remove('done');
    } else if (!freeShipping) {
      els.shipText.innerHTML = 'Te faltan <strong>' + fmt(remaining) + '</strong> para el envío gratis';
      els.shipFill.style.width = Math.min((totals.subtotal / SHIPPING_THRESHOLD) * 100, 100) + '%';
      els.shipFill.classList.remove('done');
    } else {
      els.shipText.innerHTML = '<strong>¡Envío gratis conseguido!</strong>';
      els.shipFill.style.width = '100%';
      els.shipFill.classList.add('done');
    }
  }

  function addToCart(id, size) {
    const product = getProduct(id);
    if (!product) return;

    const existing = state.cart.find(function (item) {
      return item.id === id && item.size === size;
    });

    if (existing) {
      if (existing.qty >= MAX_QTY) {
        showToast('Máximo ' + MAX_QTY + ' unidades por talla');
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({ id: id, size: size, qty: 1 });
    }

    persistCart();
    updateCartUI();
    pulseBadge();
    showToast(product.name + ' (talla ' + size + ') añadido a la cesta');
  }

  function changeQty(id, size, delta) {
    const item = state.cart.find(function (entry) {
      return entry.id === id && entry.size === size;
    });
    if (!item) return;

    if (delta > 0 && item.qty >= MAX_QTY) {
      showToast('Máximo ' + MAX_QTY + ' unidades por talla');
      return;
    }

    item.qty += delta;
    if (item.qty <= 0) {
      removeItem(id, size, true);
      return;
    }

    persistCart();
    updateCartUI();
  }

  function removeItem(id, size, skipRender) {
    state.cart = state.cart.filter(function (entry) {
      return !(entry.id === id && entry.size === size);
    });
    persistCart();
    if (!skipRender) updateCartUI();
  }

  function openCartDrawer() {
    els.cartDrawer.classList.add('open');
    els.cartOverlay.classList.add('open');
    els.cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    els.closeCart.focus();
  }

  function closeCartDrawer() {
    const hadFocus = els.cartDrawer.contains(document.activeElement);
    els.cartDrawer.classList.remove('open');
    els.cartOverlay.classList.remove('open');
    els.cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (hadFocus) els.openCart.focus();
  }

  function checkout() {
    if (!state.cart.length) return;
    const total = getCartTotals().subtotal;
    state.cart = [];
    persistCart();
    updateCartUI();
    closeCartDrawer();
    showToast('Pedido de demostración por ' + fmt(total) + '. ¡Gracias por tu compra!');
  }

  function closeMobileNav() {
    els.mainNav.classList.remove('open');
    els.menuToggle.setAttribute('aria-expanded', 'false');
  }

  function init() {
    els.heroArt.innerHTML =
      '<span class="float-tag tag-1"><strong>Hasta −50 %</strong><small>en modelos seleccionados</small></span>' +
      sneakerSVG(HERO_SNEAKER) +
      '<span class="float-tag tag-2"><strong>Envío 24-48 h</strong><small>Gratis desde 60 €</small></span>';

    els.year.textContent = String(new Date().getFullYear());
    setCategory(state.category);
    els.sortSelect.value = state.sort;
    renderProducts();
    updateCartUI();

    els.categoryChips.addEventListener('click', function (event) {
      const chip = event.target.closest('.chip');
      if (!chip) return;
      setCategory(chip.dataset.category);
      renderProducts();
    });

    els.searchInput.addEventListener('input', function () {
      state.query = els.searchInput.value.trim();
      renderProducts();
    });

    els.sortSelect.addEventListener('change', function () {
      state.sort = els.sortSelect.value;
      renderProducts();
    });

    els.clearFilters.addEventListener('click', function () {
      state.query = '';
      state.sort = 'relevance';
      els.searchInput.value = '';
      els.sortSelect.value = 'relevance';
      setCategory('all');
      renderProducts();
    });

    els.productGrid.addEventListener('click', function (event) {
      const button = event.target.closest('.add-btn');
      if (!button) return;
      const card = button.closest('.card');
      const select = card.querySelector('.size-select');
      addToCart(card.dataset.id, Number(select.value));
    });

    els.openCart.addEventListener('click', openCartDrawer);
    els.closeCart.addEventListener('click', closeCartDrawer);
    els.cartOverlay.addEventListener('click', closeCartDrawer);

    els.cartItems.addEventListener('click', function (event) {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const action = button.dataset.action;
      const id = button.dataset.id;
      const size = Number(button.dataset.size);

      if (action === 'inc') changeQty(id, size, 1);
      else if (action === 'dec') changeQty(id, size, -1);
      else if (action === 'remove') removeItem(id, size);
    });

    els.cartEmptyBtn.addEventListener('click', function () {
      closeCartDrawer();
      const catalog = document.getElementById('catalogo');
      if (catalog) catalog.scrollIntoView({ behavior: 'smooth' });
    });

    els.checkoutBtn.addEventListener('click', checkout);

    els.newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const email = els.newsletterEmail.value.trim();
      if (!email) return;
      showToast('¡Apuntado! Tu cupón del 10 % va de camino a tu correo.');
      els.newsletterForm.reset();
    });

    els.menuToggle.addEventListener('click', function () {
      const isOpen = els.mainNav.classList.toggle('open');
      els.menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    els.mainNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMobileNav();
    });

    document.querySelectorAll('[data-sort]').forEach(function (link) {
      link.addEventListener('click', function () {
        state.sort = link.dataset.sort;
        els.sortSelect.value = state.sort;
        renderProducts();
      });
    });

    document.querySelectorAll('[data-category-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        setCategory(link.dataset.categoryLink);
        renderProducts();
      });
    });

    document.querySelectorAll('a[data-demo]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        showToast('Esto es una tienda de demostración: enlace no disponible.');
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeCartDrawer();
        closeMobileNav();
      }
    });

    document.addEventListener('click', function (event) {
      if (!els.mainNav.classList.contains('open')) return;
      if (els.mainNav.contains(event.target) || els.menuToggle.contains(event.target)) return;
      closeMobileNav();
    });

    const onScroll = function () {
      els.header.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
