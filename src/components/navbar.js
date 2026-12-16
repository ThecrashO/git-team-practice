// စာမျက်နှာတိုင်းရဲ့ အပေါ်က menu bar
export function renderNavbar() {
  return `
    <nav class="navbar">
      <span class="navbar-logo">Team Shop</span>
      <span class="navbar-cart">
        ခြင်းတောင်း: <span id="cart-count">0</span> ခု ·
        <span id="cart-total">0 ကျပ်</span>
      </span>
    </nav>
  `;
}
