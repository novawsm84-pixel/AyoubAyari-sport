/*
  CONFIGURATION RAPIDE
  1) Remplace WHATSAPP_NUMBER par ton numéro au format international, sans + ni espaces.
  2) Modifie PRODUCT_PRICE si tu changes le prix.
  Exemple Tunisie : 216XXXXXXXX
*/
const WHATSAPP_NUMBER = "216XXXXXXXX";
const PRODUCT_PRICE = 29.900;
const PRODUCT_NAME = "Bandeau de sport gris — style classique";

let quantity = 1;
const quantityOutput = document.getElementById("quantityValue");
const totalOutput = document.getElementById("totalPrice");
const priceDisplay = document.getElementById("displayPrice");

function formatPrice(value) {
  return value.toFixed(3).replace(".", ",") + " TND";
}
function refreshTotal() {
  quantityOutput.textContent = quantity;
  totalOutput.textContent = formatPrice(PRODUCT_PRICE * quantity);
}
priceDisplay.innerHTML = formatPrice(PRODUCT_PRICE).replace(" TND", ' <small>TND</small>');
refreshTotal();

document.getElementById("minusQty").addEventListener("click", () => {
  quantity = Math.max(1, quantity - 1);
  refreshTotal();
});
document.getElementById("plusQty").addEventListener("click", () => {
  quantity = Math.min(20, quantity + 1);
  refreshTotal();
});

document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const error = document.getElementById("formError");
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const city = document.getElementById("customerCity").value.trim();

  if (!name || !phone || !city) {
    error.textContent = "Merci de remplir tous les champs.";
    return;
  }
  if (WHATSAPP_NUMBER.includes("X") || WHATSAPP_NUMBER.length < 8) {
    error.textContent = "Le vendeur doit d’abord configurer son numéro WhatsApp dans script.js.";
    return;
  }

  error.textContent = "";
  const message = [
    "Bonjour, je souhaite commander :",
    "",
    "Produit : " + PRODUCT_NAME,
    "Quantité : " + quantity,
    "Prix unitaire : " + formatPrice(PRODUCT_PRICE),
    "Total estimé : " + formatPrice(PRODUCT_PRICE * quantity),
    "",
    "Nom : " + name,
    "Téléphone : " + phone,
    "Ville / gouvernorat : " + city,
    "",
    "Merci de me confirmer la disponibilité et les frais de livraison."
  ].join("\n");

  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
menuButton.addEventListener("click", () => {
  const nav = document.querySelector(".desktop-nav");
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  if (!isOpen) {
    nav.style.display = "flex";
    nav.style.position = "absolute";
    nav.style.top = "70px";
    nav.style.left = "0";
    nav.style.right = "0";
    nav.style.padding = "22px 6%";
    nav.style.background = "#181a17";
    nav.style.flexDirection = "column";
    nav.style.borderBottom = "1px solid rgba(255,255,255,.13)";
  } else {
    nav.removeAttribute("style");
  }
});
document.querySelectorAll(".desktop-nav a").forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  if (window.innerWidth <= 600) document.querySelector(".desktop-nav").removeAttribute("style");
}));
