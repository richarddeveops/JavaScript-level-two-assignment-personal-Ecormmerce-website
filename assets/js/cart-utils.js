const validIds=new Set([1,2,3,4,5,6,7,8]);
export function normalizeCart(value){if(!Array.isArray(value))return [];const seen=new Map();for(const row of value){const id=Number(row?.id),qty=Math.floor(Number(row?.qty));if(!validIds.has(id)||!Number.isFinite(qty)||qty<1)continue;seen.set(id,Math.min(99,(seen.get(id)||0)+qty));}return [...seen].map(([id,qty])=>({id,qty}));}
export function cartSubtotal(cart,products){return cart.reduce((sum,item)=>{const product=products.find(p=>p.id===item.id);return sum+(product?product.price*item.qty:0)},0)}
