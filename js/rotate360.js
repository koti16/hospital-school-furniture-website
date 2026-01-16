// js/product.js
// SAFE product loader (no crashes)

const products = {
  "ot-light": {
    name: "OT Light",
    category: "Hospital Equipment",
    description: "High intensity OT light designed for operation theatres."
  },
  "icu-bed": {
    name: "ICU Bed",
    category: "Hospital Equipment",
    description: "Electric ICU bed with adjustable positions."
  },
  "student-desk": {
    name: "Student Desk",
    category: "School Furniture",
    description: "Ergonomic desk suitable for classrooms."
  }
};

// Read URL parameter
const params = new URLSearchParams(window.location.search);
const productKey = params.get("name");

// Get elements SAFELY
const nameEl = document.getElementById("productName");
const categoryEl = document.getElementById("productCategory");
const descEl = document.getElementById("productDescription");

// Only update if product exists
if (productKey && products[productKey]) {
  const product = products[productKey];

  if (nameEl) nameEl.textContent = product.name;
  if (categoryEl) categoryEl.textContent = product.category;
  if (descEl) descEl.textContent = product.description;

} else {
  if (nameEl) nameEl.textContent = "Product";
}
