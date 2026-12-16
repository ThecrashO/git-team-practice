import { getProducts } from "../services/product-service.js";
import { calculateTotal } from "../utils/calculate-total.js";
import { renderNavbar } from "../components/navbar.js";
import { renderProductCard } from "../components/product-card.js";

// Home စာမျက်နှာ — ပစ္စည်းတွေကို ပြပြီး ခြင်းထဲ ထည့်လို့ ရအောင် လုပ်တယ်

const cart = [];

function showProducts() {
  const products = getProducts();
  const list = document.getElementById("product-list");

  list.innerHTML = products.map((product) => renderProductCard(product)).join("");

  list.addEventListener("click", (event) => {
    const button = event.target.closest(".add-button");
    if (!button) {
      return;
    }

    const product = products.find((item) => item.id === Number(button.dataset.id));
    cart.push(product);
    updateCart();
  });
}

function updateCart() {
  const total = calculateTotal(cart);

  document.getElementById("cart-count").textContent = cart.length;
  document.getElementById("cart-total").textContent = total.toLocaleString("en-US") + " ကျပ်";
}

document.getElementById("navbar").innerHTML = renderNavbar();
showProducts();
