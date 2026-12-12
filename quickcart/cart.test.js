// Tests for cart.js. Run them with:  node --test
// Uses Node's built-in test tools, so nothing needs to be installed.
const test = require("node:test");
const assert = require("node:assert");
const { cart, getShipping, getTotal } = require("./cart.js");

test("shipping costs $5", () => {
  assert.strictEqual(getShipping(), 5);
});

test("empty cart total is just shipping", () => {
  cart.length = 0; // empty the cart
  assert.strictEqual(getTotal(), 5);
});

test("total is item prices plus shipping", () => {
  cart.length = 0;
  cart.push({ name: "Shirt", price: 20 });
  cart.push({ name: "Hat", price: 10 });
  assert.strictEqual(getTotal(), 35); // 20 + 10 + 5 shipping
});
