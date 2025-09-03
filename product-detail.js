const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"));

fetch("data/products.json")
  .then(res => res.json())
  .then(products => {
    let product = products.find(p => p.id === productId);
    if (!product) {
      document.getElementById("product-detail").innerHTML = "<p>Product not found</p>";
      return;
    }
    document.getElementById("product-detail").innerHTML = `
      <div class="card">
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <h3>Rs ${product.price}</h3>
        <button onclick="addToCart(${product.id})" class="btn">Add to Cart</button>
      </div>
    `;
  });

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("perform_cart")) || [];
  let found = cart.find(p => p.id === id);
  if(found) { found.qty++; } 
  else { cart.push({id, qty:1}); }
  localStorage.setItem("perform_cart", JSON.stringify(cart));
  alert("Added to Cart!");
}
