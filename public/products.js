// ─────────────────────────────────────────────────────────────
//  products.js — every item the store sells, in one place.
//  The key on the left is the product code (SKU). Amounts are in cents.
//  To change a price, edit it here AND the display price in public/index.html.
//  To add a product, add a line here and an option in public/index.html.
// ─────────────────────────────────────────────────────────────
module.exports = {
  'konami-3day':     { name: 'Konami — 3 Day Key',        amount: 500,  noun: 'key' },
  'konami-month':    { name: 'Konami — 1 Month Key',      amount: 1000, noun: 'key' },
  'konami-lifetime': { name: 'Konami — Lifetime Key',     amount: 1500, noun: 'key' },
  'fallen-standard': { name: 'Fallen Account — Standard', amount: 215,  noun: 'account' },
};
