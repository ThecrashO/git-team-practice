import { formatPrice } from "../utils/format-price.js";

// ပစ္စည်း တစ်ခုချင်းကို ကတ်ပုံစံနဲ့ ပြတယ်
export function renderProductCard(product) {
  return `
    <article class="product-card">
      <h2 class="product-name">${product.name}</h2>
      <p class="product-price">${formatPrice(product.price)}</p>
      <button class="add-button" data-id="${product.id}">ခြင်းထဲ ထည့်မယ်</button>
    </article>
  `;
}
