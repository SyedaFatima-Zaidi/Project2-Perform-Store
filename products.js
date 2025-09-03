fetch("data/products.json")
  .then(res => res.json())
  .then(products => {
    let container = document.getElementById("product-list");
    container.innerHTML = products.map(p => `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Rs ${p.price}</p>
        <a href="product.html?id=${p.id}" class="btn">View</a>
        <button onclick="addToCart(${p.id})" class="btn">Add to Cart</button>
      </div>
    `).join("");
  });

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("perform_cart")) || [];
  let found = cart.find(p => p.id === id);
  if(found) { found.qty++; } 
  else { cart.push({id, qty:1}); }
  localStorage.setItem("perform_cart", JSON.stringify(cart));
  alert("Item added to cart!");
}
