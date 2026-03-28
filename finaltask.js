let allProducts = [];
let filteredProducts = [];

// Fetch API
async function fetchProducts() {
  try {
    document.getElementById("loader").style.display = "block";

    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    allProducts = data;
    filteredProducts = data;

    displayProducts(data);

    document.getElementById("loader").style.display = "none";
  } catch (err) {
    document.getElementById("loader").style.display = "none";
    document.getElementById("error").innerText = "Error loading data";
  }
}

// Display Products
function displayProducts(products) {
  let container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(product => {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}">
      <h4>${product.title.slice(0, 20)}</h4>
      <p>${product.description.slice(0, 60)}...</p>
      <button class="price-btn">$${product.price}</button>
      <br>
      <button onclick="viewDetails(${product.id})">View More</button>
    `;

    container.appendChild(card);
  });
}

// Search Filter
document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase();

  let filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(value)
  );

  filteredProducts = filtered;
  displayProducts(filtered);
});

// Category Filter
document.getElementById("category").addEventListener("change", function () {
  let value = this.value;

  let filtered = value === "all"
    ? allProducts
    : allProducts.filter(p => p.category === value);

  filteredProducts = filtered;
  displayProducts(filtered);
});

// Sort Price
function sortPrice(type) {
  let sorted = [...filteredProducts].sort((a, b) => {
    return type === "low" ? a.price - b.price : b.price - a.price;
  });

  displayProducts(sorted);
}

// View Details (Modal)
function viewDetails(id) {
  let product = allProducts.find(p => p.id === id);

  let modal = document.getElementById("modal");
  let content = document.getElementById("modalContent");

  content.innerHTML = `
    <h3>${product.title}</h3>
    <img src="${product.image}" style="height:100px">
    <p>${product.description}</p>
    <p><b>Price:</b> $${product.price}</p>
    <button onclick="closeModal()">Close</button>
  `;

  modal.style.display = "flex";
}

// Close Modal
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Initial Call
fetchProducts();