import { calculateConversion, filterCurrencies } from "@/utils/currencyUtils";
import { Currency } from "@/types/currency";

const mockCurrencies: Currency[] = [
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
];

describe("calculateConversion", () => {
  it("multiplies amount by rate", () => {
    expect(calculateConversion(10, 0.85)).toBeCloseTo(8.5);
  });

  it("returns 0 when rate is null", () => {
    expect(calculateConversion(10, null)).toBe(0);
  });

  it("returns 0 when amount is 0", () => {
    expect(calculateConversion(0, 0.85)).toBe(0);
  });
});

describe("filterCurrencies", () => {
  it("excludes the given currency code", () => {
    const result = filterCurrencies(mockCurrencies, "USD");
    expect(result).toHaveLength(2);
    expect(result.find((currency) => currency.code === "USD")).toBeUndefined();
  });

  it("returns all currencies if code does not exist", () => {
    const result = filterCurrencies(mockCurrencies, "JPY");
    expect(result).toHaveLength(3);
  });

  it("returns empty array if currencies is empty", () => {
    expect(filterCurrencies([], "USD")).toEqual([]);
  });
});
