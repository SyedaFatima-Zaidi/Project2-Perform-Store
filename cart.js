fetch("data/products.json")
  .then(res => res.json())
  .then(products => {
    let cart = JSON.parse(localStorage.getItem("perform_cart")) || [];
    let container = document.getElementById("cart-items");
    let total = 0;

    if (cart.length === 0) {
      container.innerHTML = "<p>Your cart is empty.</p>";
      document.getElementById("cart-total").innerText = "";
      return;
    }

    container.innerHTML = cart.map(item => {
      let product = products.find(p => p.id === item.id);
      let subtotal = product.price * item.qty;
      total += subtotal;
      return `
        <div class="cart-item">
          <h4>${product.name}</h4>
          <p>Price: Rs ${product.price}</p>
          <p>Qty: 
            <button onclick="updateQty(${item.id}, -1)">-</button>
            ${item.qty}
            <button onclick="updateQty(${item.id}, 1)">+</button>
          </p>
          <p>Subtotal: Rs ${subtotal}</p>
          <button onclick="removeItem(${item.id})" class="btn">Remove</button>
        </div>
        <hr>
      `;
    }).join("");

    document.getElementById("cart-total").innerText = `Total: Rs ${total}`;
  });

function updateQty(id, change) {
  let cart = JSON.parse(localStorage.getItem("perform_cart")) || [];
  let item = cart.find(p => p.id === id);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) cart = cart.filter(p => p.id !== id);
    localStorage.setItem("perform_cart", JSON.stringify(cart));
    location.reload();
  }
}

function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("perform_cart")) || [];
  cart = cart.filter(p => p.id !== id);
  localStorage.setItem("perform_cart", JSON.stringify(cart));
  location.reload();
}
