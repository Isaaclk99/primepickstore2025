let cart = [];

function addToCart(name, price) {
  cart.push({name, price});
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(${name} added to cart!);
}

function loadCart() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartItems = document.getElementById("cart-items");
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach(item => {
    cartItems.innerHTML += <p>${item.name} - $${item.price}</p>;
    total += item.price;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}

window.onload = () => {
  if(document.getElementById("cart-items")) {
    loadCart();
  }
}