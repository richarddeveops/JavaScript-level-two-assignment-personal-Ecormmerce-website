import { products } from './products.js';
import { renderProductDetails } from './details.js';
import { normalizeCart } from './cart-utils.js';
import { initCheckout } from './checkout.js';
import { normalizeAccount } from './account-utils.js';
import { normalizeWishlist } from './wishlist-utils.js';
import { initOrders } from './orders.js';
import { initAdmin } from './admin.js';
import { initThemes } from './themes.js';

const $ = (s, root = document) => root.querySelector(s);
const money = (n) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(n);

const read = (key, fallback = []) => {
  try {
    return JSON.parse(localStorage.getItem('volt-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem('volt-' + key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted contexts.
  }
};

const FINISH_OPTIONS = [
  { id: 'graphite', label: 'GRAPHITE', alt: 'Studio headphones, graphite finish' },
  { id: 'silver', label: 'SILVER', alt: 'Studio headphones, silver finish' },
  { id: 'midnight', label: 'MIDNIGHT', alt: 'Studio headphones, midnight blue finish' }
];

let cart = normalizeCart(read('cart'));
let wishlist = normalizeWishlist(read('wishlist'));
let category = 'All';
let query = '';
let sort = 'featured';
let selectedFinish = read('headphone-finish', 'graphite');
if (!FINISH_OPTIONS.some((f) => f.id === selectedFinish)) selectedFinish = 'graphite';
let toastTimer;

function toast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

function counts() {
  const totalQty = cart.reduce((n, x) => n + x.qty, 0);
  const cartCount = $('#cart-count');
  const wishCount = $('#wishlist-count');
  if (cartCount) cartCount.textContent = String(totalQty).padStart(2, '0');
  if (wishCount) wishCount.textContent = String(wishlist.length);
}

function renderVariantAccordion(product) {
  if (product.id !== 1) return '';
  return `
    <div class="vm-variant-accordion" role="group" aria-label="Headphone finish options">
      <span class="vm-variant-heading">AVAILABLE FINISHES</span>
      <div class="vm-variant-panels">
        ${FINISH_OPTIONS.map(
          (finish) => `
          <input class="vm-variant-input" type="radio" name="vm-headphone-finish" id="vm-finish-${finish.id}" value="${finish.id}" ${selectedFinish === finish.id ? 'checked' : ''} aria-label="${finish.label} finish">
          <label class="vm-variant-panel vm-finish-${finish.id}" for="vm-finish-${finish.id}">
            <img src="${product.image}" alt="${finish.alt}">
            <span>${finish.label}</span>
          </label>`
        ).join('')}
      </div>
    </div>`;
}

function productCard(p, index) {
  const num = String(index + 1).padStart(2, '0');
  const wished = wishlist.includes(p.id);
  const badgeClass = p.id === 1 ? 'product-badge' : 'product-badge badge-outline';
  const finishClass = p.id === 1 ? ` vm-card-finish-${selectedFinish}` : '';
  return `
    <article class="product-card${finishClass}" data-product-id="${p.id}">
      <div class="product-visual" data-view="${p.id}" role="button" tabindex="0" aria-label="View ${p.name} details">
        <span class="product-number">${num} / ${p.category.toUpperCase()}</span>
        ${p.tag ? `<span class="${badgeClass}">${p.tag}</span>` : ''}
        <button class="wish-toggle" type="button" data-wish="${p.id}" aria-pressed="${wished}" aria-label="${wished ? 'Remove' : 'Add'} ${p.name} ${wished ? 'from' : 'to'} wishlist">${wished ? '♥' : '♡'}</button>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <button class="product-visual-plus" type="button" data-add="${p.id}" aria-label="Add ${p.name} to bag" title="Add to bag">+</button>
      </div>
      ${renderVariantAccordion(p)}
      <div class="product-details">
        <div>
          <h3><button type="button" class="product-title-btn" data-view="${p.id}">${p.name}</button></h3>
          <p>${p.description}</p>
        </div>
        <strong>${money(p.price)}</strong>
      </div>
    </article>`;
}

function render() {
  const list = products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query)
  );
  if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  const grid = $('#product-grid');
  if (grid) grid.innerHTML = list.map((p, i) => productCard(p, i)).join('');
  const empty = $('#empty-state');
  if (empty) empty.classList.toggle('hidden', list.length > 0);
  const selected = $('#selected-count');
  if (selected) selected.textContent = String(list.length).padStart(2, '0');
}

function openDrawer(title, content, foot = '') {
  $('#drawer-title').textContent = title;
  $('#drawer-content').innerHTML = content;
  $('#drawer-foot').innerHTML = foot;
  $('#overlay').classList.add('open');
  $('#drawer').classList.add('open');
  $('#drawer').setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  $('#drawer').classList.remove('open');
  $('#overlay').classList.remove('open');
  $('#drawer').setAttribute('aria-hidden', 'true');
}

function addCart(id) {
  const item = cart.find((x) => x.id === id);
  item ? item.qty++ : cart.push({ id, qty: 1 });
  save('cart', cart);
  counts();
  const suffix = id === 1 ? ` (${selectedFinish.toUpperCase()})` : '';
  toast(`Added to your bag${suffix}`);
}

function cartView() {
  if (!cart.length) {
    return openDrawer('Your bag', '<p class="empty-state">Your bag is waiting for something good.</p>');
  }
  const total = cart.reduce((n, x) => {
    const product = products.find((p) => p.id === x.id);
    return n + (product ? product.price * x.qty : 0);
  }, 0);
  const rows = cart
    .map((x) => {
      const p = products.find((v) => v.id === x.id);
      if (!p) return '';
      return `<div class="drawer-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty-control"><button type="button" data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button type="button" data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button type="button" class="icon-button" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`;
    })
    .join('');
  openDrawer(
    'Your bag',
    rows,
    `<div class="drawer-total"><span>Subtotal</span><span>${money(total)}</span></div><button type="button" class="button button-primary" id="checkout-start">Continue to checkout ↗</button>`
  );
}

function wishlistView() {
  const items = products.filter((p) => wishlist.includes(p.id));
  openDrawer(
    'Saved pieces',
    items.length
      ? items
          .map(
            (p) =>
              `<div class="drawer-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>${money(p.price)}</p><button type="button" class="text-link" data-add="${p.id}">Add to bag +</button></div><button type="button" class="icon-button" data-wish="${p.id}" aria-label="Remove ${p.name} from wishlist">♥</button></div>`
          )
          .join('')
      : '<p class="empty-state">Save the pieces you want to come back to.</p>'
  );
}

function details(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  $('#product-dialog-content').innerHTML = renderProductDetails(p, money);
  $('#product-dialog').showModal();
}

function account() {
  const user = normalizeAccount(read('user', null));
  $('#account-content').innerHTML = user
    ? `<div class="account-panel"><p class="eyebrow">YOUR VOLT ACCOUNT</p><h2>Welcome back, ${user.name}</h2><p>Signed in as ${user.email}. This is a local demo account on this browser.</p><button type="button" class="button button-primary" id="account-logout">Sign out</button></div>`
    : `<div class="account-panel"><p class="eyebrow">YOUR VOLT ACCOUNT</p><h2>Welcome to Volt.</h2><p>Create a demo account or sign in. Details stay in this browser only.</p><form id="account-form"><div class="form-field"><label for="account-name">Name</label><input id="account-name" name="name" required></div><div class="form-field"><label for="account-email">Email</label><input id="account-email" name="email" type="email" required></div><button type="submit" class="button button-primary">Create demo account ↗</button></form></div>`;
  $('#account-dialog').showModal();
}

function setActiveCategory(nextCategory) {
  category = nextCategory;
  $('#category-tabs')
    ?.querySelectorAll('button[data-category]')
    .forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle('category-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  render();
}

export function initStore() {
  initCheckout();
  initOrders();
  initAdmin();
  initThemes();

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  render();
  counts();

  $('#category-tabs')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-category]');
    if (!b) return;
    setActiveCategory(b.dataset.category);
  });

  $('#product-search')?.addEventListener('input', (e) => {
    query = e.target.value.toLowerCase().trim();
    render();
  });

  $('#sort-products')?.addEventListener('change', (e) => {
    sort = e.target.value;
    render();
  });

  const grid = $('#product-grid');
  grid?.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    const wish = e.target.closest('[data-wish]');
    const view = e.target.closest('[data-view]');
    if (add) {
      e.stopPropagation();
      addCart(+add.dataset.add);
      return;
    }
    if (wish) {
      e.stopPropagation();
      const id = +wish.dataset.wish;
      const removing = wishlist.includes(id);
      wishlist = removing ? wishlist.filter((x) => x !== id) : [...wishlist, id];
      save('wishlist', wishlist);
      counts();
      render();
      toast(removing ? 'Removed from saved pieces' : 'Saved to wishlist');
      return;
    }
    if (view && !e.target.closest('button:not(.product-title-btn)')) {
      details(+view.dataset.view);
    }
  });

  grid?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const visual = e.target.closest('.product-visual[data-view]');
    if (!visual || e.target.closest('button')) return;
    e.preventDefault();
    details(+visual.dataset.view);
  });

  grid?.addEventListener('change', (e) => {
    const finishInput = e.target.closest('input[name="vm-headphone-finish"]');
    if (!finishInput) return;
    selectedFinish = finishInput.value;
    save('headphone-finish', selectedFinish);
    const card = finishInput.closest('.product-card');
    if (card) {
      card.classList.remove('vm-card-finish-graphite', 'vm-card-finish-silver', 'vm-card-finish-midnight');
      card.classList.add(`vm-card-finish-${selectedFinish}`);
    }
    toast(`Selected ${selectedFinish.toUpperCase()} finish`);
  });

  $('#cart-open')?.addEventListener('click', cartView);
  $('#wishlist-open')?.addEventListener('click', wishlistView);
  $('#account-open')?.addEventListener('click', account);
  $('#drawer-close')?.addEventListener('click', closeDrawer);
  $('#overlay')?.addEventListener('click', closeDrawer);

  $('#drawer-content')?.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]');
    const r = e.target.closest('[data-remove]');
    const a = e.target.closest('[data-add]');
    const w = e.target.closest('[data-wish]');
    if (q) {
      const x = cart.find((v) => v.id === +q.dataset.qty);
      if (!x) return;
      x.qty += +q.dataset.delta;
      if (x.qty < 1) cart = cart.filter((v) => v.id !== x.id);
      save('cart', cart);
      counts();
      cartView();
    }
    if (r) {
      cart = cart.filter((v) => v.id !== +r.dataset.remove);
      save('cart', cart);
      counts();
      cartView();
    }
    if (a) {
      addCart(+a.dataset.add);
      cartView();
    }
    if (w) {
      wishlist = wishlist.filter((v) => v !== +w.dataset.wish);
      save('wishlist', wishlist);
      counts();
      render();
      wishlistView();
    }
  });

  $('#product-dialog')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
    const a = e.target.closest('[data-add]');
    if (a) {
      addCart(+a.dataset.add);
      e.currentTarget.close();
    }
  });
  $('#dialog-close')?.addEventListener('click', () => $('#product-dialog').close());
  $('#account-close')?.addEventListener('click', () => $('#account-dialog').close());
  $('#account-dialog')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  });

  $('#account-content')?.addEventListener('submit', (e) => {
    if (e.target.id !== 'account-form') return;
    e.preventDefault();
    const f = new FormData(e.target);
    const candidate = normalizeAccount({ name: f.get('name'), email: f.get('email') });
    if (!candidate) {
      toast('Please enter a valid name and email');
      return;
    }
    save('user', candidate);
    $('#account-dialog').close();
    toast('Demo account created');
  });

  $('#account-content')?.addEventListener('click', (e) => {
    if (e.target.id === 'account-logout') {
      localStorage.removeItem('volt-user');
      $('#account-dialog').close();
      toast('Signed out');
    }
  });

  $('#newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = $('#newsletter-message');
    if (msg) msg.textContent = 'You’re on the list — thanks for joining.';
    e.target.reset();
    toast('Subscribed to Volt dispatch');
  });

  $('#search-toggle')?.addEventListener('click', () => {
    $('#shop')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $('#product-search')?.focus(), 200);
  });

  $('#menu-toggle')?.addEventListener('click', () => {
    const nav = $('.main-nav');
    const toggle = $('#menu-toggle');
    if (!nav || !toggle) return;
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  $('.main-nav')?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      $('.main-nav')?.classList.remove('open');
      $('#menu-toggle')?.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  document.addEventListener('volt:cart-cleared', () => {
    cart = [];
    save('cart', cart);
    counts();
    closeDrawer();
  });

  document.querySelector('.collection-grid')?.addEventListener('click', (e) => {
    const link = e.target.closest('[data-category]');
    if (!link) return;
    setActiveCategory(link.dataset.category);
  });
}
