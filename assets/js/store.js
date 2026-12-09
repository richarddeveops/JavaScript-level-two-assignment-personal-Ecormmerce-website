import { products } from './products.js';
import { renderProductDetails } from './details.js';
import { normalizeCart } from './cart-utils.js';
import { initCheckout } from './checkout.js';
import { normalizeAccount } from './account-utils.js';
import { normalizeWishlist } from './wishlist-utils.js';
import { initOrders } from './orders.js';
import { initAdmin } from './admin.js';
import { initThemes } from './themes.js';
const $ = (s,root=document)=>root.querySelector(s);
const money = n => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(n);
const read=(key,fallback=[])=>{try{return JSON.parse(localStorage.getItem('volt-'+key))??fallback}catch{return fallback}};
const save=(key,value)=>localStorage.setItem('volt-'+key,JSON.stringify(value));
let cart=normalizeCart(read('cart')),wishlist=normalizeWishlist(read('wishlist')),category='All',query='',sort='featured';
let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function counts(){$('#cart-count').textContent=cart.reduce((n,x)=>n+x.qty,0);$('#wishlist-count').textContent=wishlist.length}
function productCard(p){return `<article class="product-card"><div class="product-image" data-view="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}<button class="wish-toggle" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?'♥':'♡'}</button></div><div class="product-info"><span class="product-category">${p.category} · ★ ${p.rating}</span><h3>${p.name}</h3><p class="product-description">${p.description}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></div></article>`}
function render(){let list=products.filter(p=>(category==='All'||p.category===category)&&(`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query)));if(sort==='price-low')list.sort((a,b)=>a.price-b.price);if(sort==='price-high')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));$('#product-grid').innerHTML=list.map(productCard).join('');$('#empty-state').classList.toggle('hidden',list.length>0)}
function openDrawer(title,content,foot=''){ $('#drawer-title').textContent=title;$('#drawer-content').innerHTML=content;$('#drawer-foot').innerHTML=foot;$('#overlay').classList.add('open');$('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false')}
function closeDrawer(){$('#drawer').classList.remove('open');$('#overlay').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true')}
function addCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save('cart',cart);counts();toast('Added to your bag')}
function cartView(){if(!cart.length)return openDrawer('Your bag','<p class="empty-state">Your bag is waiting for something good.</p>');const total=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);const rows=cart.map(x=>{const p=products.find(v=>v.id===x.id);return `<div class="drawer-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button>${x.qty}<button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="icon-button" data-remove="${p.id}" aria-label="Remove item">×</button></div>`}).join('');openDrawer('Your bag',rows,`<div class="drawer-total"><span>Subtotal</span><span>${money(total)}</span></div><button class="button button-primary" id="checkout-start">Continue to checkout ↗</button>`)}
function wishlistView(){const items=products.filter(p=>wishlist.includes(p.id));openDrawer('Saved pieces',items.length?items.map(p=>`<div class="drawer-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${money(p.price)}</p><button class="text-link" data-add="${p.id}">Add to bag +</button></div><button class="icon-button" data-wish="${p.id}">♥</button></div>`).join(''):'<p class="empty-state">Save the pieces you want to come back to.</p>')}
function details(id){const p=products.find(x=>x.id===id);if(!p)return;$('#product-dialog-content').innerHTML=renderProductDetails(p,money);$('#product-dialog').showModal()}
function account(){const user=normalizeAccount(read('user',null));$('#account-content').innerHTML=user?`<div class="account-panel"><p class="eyebrow">YOUR VOLT ACCOUNT</p><h2>Welcome back, ${user.name}</h2><p>Signed in as ${user.email}. This is a local demo account on this browser.</p><button class="button button-primary" id="account-logout">Sign out</button></div>`:`<div class="account-panel"><p class="eyebrow">YOUR VOLT ACCOUNT</p><h2>Welcome to Volt.</h2><p>Create a demo account or sign in. Details stay in this browser only.</p><form id="account-form"><div class="form-field"><label for="account-name">Name</label><input id="account-name" name="name" required></div><div class="form-field"><label for="account-email">Email</label><input id="account-email" name="email" type="email" required></div><button class="button button-primary">Create demo account ↗</button></form></div>`;$('#account-dialog').showModal()}
export function initStore(){
 initCheckout();
 initOrders();
 initAdmin();
 initThemes();
 $('#year').textContent=new Date().getFullYear();render();counts();
 $('#category-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;category=b.dataset.category;$('#category-tabs').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));render()});
 $('#product-search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();render()});
 $('#sort-products').addEventListener('change',e=>{sort=e.target.value;render()});
 $('#product-grid').addEventListener('click',e=>{const add=e.target.closest('[data-add]'),wish=e.target.closest('[data-wish]'),view=e.target.closest('[data-view]');if(add)addCart(+add.dataset.add);if(wish){const id=+wish.dataset.wish;wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save('wishlist',wishlist);counts();render()}if(view&&!e.target.closest('button'))details(+view.dataset.view)});
 $('#cart-open').addEventListener('click',cartView);$('#wishlist-open').addEventListener('click',wishlistView);$('#account-open').addEventListener('click',account);
 $('#drawer-close').addEventListener('click',closeDrawer);$('#overlay').addEventListener('click',closeDrawer);
 $('#drawer-content').addEventListener('click',e=>{const q=e.target.closest('[data-qty]'),r=e.target.closest('[data-remove]'),a=e.target.closest('[data-add]'),w=e.target.closest('[data-wish]');if(q){const x=cart.find(v=>v.id===+q.dataset.qty);x.qty+=+q.dataset.delta;if(x.qty<1)cart=cart.filter(v=>v.id!==x.id);save('cart',cart);counts();cartView()}if(r){cart=cart.filter(v=>v.id!==+r.dataset.remove);save('cart',cart);counts();cartView()}if(a){addCart(+a.dataset.add);cartView()}if(w){wishlist=wishlist.filter(v=>v!==+w.dataset.wish);save('wishlist',wishlist);counts();wishlistView()}});
 $('#product-dialog').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.close();const a=e.target.closest('[data-add]');if(a){addCart(+a.dataset.add);e.currentTarget.close()}});
 $('#dialog-close').addEventListener('click',()=>$('#product-dialog').close());$('#account-close').addEventListener('click',()=>$('#account-dialog').close());
 $('#account-content').addEventListener('submit',e=>{if(e.target.id!=='account-form')return;e.preventDefault();const f=new FormData(e.target);save('user',{name:f.get('name').trim(),email:f.get('email').trim()});$('#account-dialog').close();toast('Demo account created')});
 $('#account-content').addEventListener('click',e=>{if(e.target.id==='account-logout'){localStorage.removeItem('volt-user');$('#account-dialog').close();toast('Signed out')}});
 $('#newsletter-form').addEventListener('submit',e=>{e.preventDefault();$('#newsletter-message').textContent='You’re on the list — thanks for joining.';e.target.reset()});
 $('#search-toggle').addEventListener('click',()=>{$('#product-search').focus();$('#shop').scrollIntoView({behavior:'smooth'})});
 $('#menu-toggle').addEventListener('click',()=>$('.main-nav').classList.toggle('open'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
 document.addEventListener('volt:cart-cleared',()=>{cart=[];save('cart',cart);counts()});
 document.querySelector('.collection-grid').addEventListener('click',e=>{const link=e.target.closest('[data-category]');if(!link)return;category=link.dataset.category;$('#category-tabs').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.category===category));render()});
}
