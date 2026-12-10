const test = require('node:test');
const assert = require('node:assert/strict');

test('normalizes valid cart rows and merges duplicate product ids', async()=>{
  const cart = await import('../assets/js/cart-utils.js');
  assert.deepEqual(cart.normalizeCart([{id:1,qty:2},{id:'1',qty:3},{id:999,qty:1},{id:2,qty:-1}]),[{id:1,qty:5}]);
});
test('caps cart quantities and rejects malformed values', async()=>{
  const cart = await import('../assets/js/cart-utils.js');
  assert.deepEqual(cart.normalizeCart([{id:2,qty:200},{id:3,qty:'no'}]),[{id:2,qty:99}]);
});
test('calculates subtotal using known products only', async()=>{
  const cart = await import('../assets/js/cart-utils.js');
  assert.equal(cart.cartSubtotal([{id:1,qty:2},{id:999,qty:5}],[{id:1,price:100}]),200);
});
test('normalizes wishlist ids, removes duplicates and unknown ids', async()=>{
  const wishlist = await import('../assets/js/wishlist-utils.js');
  assert.deepEqual(wishlist.normalizeWishlist([1,'2',2,8,99,'bad']),[1,2,8]);
});
test('normalizes account profile and lowercases email', async()=>{
  const account = await import('../assets/js/account-utils.js');
  assert.deepEqual(account.normalizeAccount({name:'  Ray  ',email:'RAY@EXAMPLE.COM'}),{name:'Ray',email:'ray@example.com',createdAt:null});
});
test('rejects invalid account profile data', async()=>{
  const account = await import('../assets/js/account-utils.js');
  assert.equal(account.normalizeAccount({name:'',email:'bad'}),null);
});
