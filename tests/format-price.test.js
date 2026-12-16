import { describe, expect, it } from "vitest";
import { formatPrice } from "../src/utils/format-price.js";

describe("formatPrice", () => {
  it("1500 ကို '1,500 ကျပ်' ပြောင်းတယ်", () => {
    expect(formatPrice(1500)).toBe("1,500 ကျပ်");
  });

  it("0 ကို '0 ကျပ်' ပြောင်းတယ်", () => {
    expect(formatPrice(0)).toBe("0 ကျပ်");
  });
});
