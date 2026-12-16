// ခြင်းထဲက ပစ္စည်းတွေရဲ့ စုစုပေါင်း ဈေးနှုန်းကို တွက်တယ်
export function calculateTotal(items) {
  let total = 0;

  for (let i = 1; i < items.length; i++) {
    total += items[i].price;
  }

  return total;
}
