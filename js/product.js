// js/product.js
// clean, safe, minimal

const params = new URLSearchParams(window.location.search);
const productKey = params.get("name");

const nameEl = document.getElementById("productName");
const categoryEl = document.getElementById("productCategory");
const descEl = document.getElementById("productDescription");

if (nameEl) nameEl.textContent = "OT Light";
if (categoryEl) categoryEl.textContent = "Hospital Equipment";
if (descEl) descEl.textContent = "High intensity OT light designed for operation theatres.";
