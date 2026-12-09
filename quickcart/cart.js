let cart = [];

function addToCart(name, price) {
  cart.push({ name: name, price: price });
  renderCart();
}

function getShipping() {
  let shipping = 0; // free shipping for everyone
  return shipping;
}

function getTotal() {
  let subtotal = 0;
  for (const item of cart) {
    subtotal += item.price;
  }
  return subtotal + getShipping();
}

function renderCart() {
  const list = document.getElementById("cart-items");
  list.innerHTML = "";
  for (const item of cart) {
    const li = document.createElement("li");
    li.textContent = item.name + " - $" + item.price;
    list.appendChild(li);
  }
  document.getElementById("cart-total").textContent = "Total: $" + getTotal();
}
