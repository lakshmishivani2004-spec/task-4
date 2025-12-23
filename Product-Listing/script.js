let products = [
  { name: "Phone", category: "electronics", price: 200 },
  { name: "Laptop", category: "electronics", price: 800 },
  { name: "Shirt", category: "fashion", price: 50 }
];

let filtered = [...products];

function display(data) {
  document.getElementById("products").innerHTML =
    data.map(p => `<p>${p.name} - $${p.price}</p>`).join("");
}

function filterCategory(cat) {
  filtered = cat === "all" ? products : products.filter(p => p.category === cat);
  display(filtered);
}

function sortPrice(order) {
  if (order === "low") filtered.sort((a, b) => a.price - b.price);
  if (order === "high") filtered.sort((a, b) => b.price - a.price);
  display(filtered);
}

display(products);
