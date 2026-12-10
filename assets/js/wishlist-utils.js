const allowed=new Set([1,2,3,4,5,6,7,8]);
export function normalizeWishlist(value){if(!Array.isArray(value))return [];return [...new Set(value.map(Number).filter(id=>allowed.has(id)))];}
