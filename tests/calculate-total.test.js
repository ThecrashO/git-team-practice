import { describe, expect, it } from "vitest";
import { calculateTotal } from "../src/utils/calculate-total.js";

describe("calculateTotal", () => {
  it("ပစ္စည်း မရှိရင် 0", () => {
    expect(calculateTotal([])).toBe(0);
  });

  it("ပစ္စည်း ၁ ခု", () => {
    expect(calculateTotal([{ price: 1500 }])).toBe(1500);
  });

  it("ပစ္စည်း ၃ ခု", () => {
    expect(calculateTotal([{ price: 1500 }, { price: 2500 }, { price: 3000 }])).toBe(7000);
  });
});
