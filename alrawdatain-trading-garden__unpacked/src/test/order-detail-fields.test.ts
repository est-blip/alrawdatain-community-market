import { describe, expect, it } from "vitest";
import { detailValue, storedDetailFields } from "@/lib/order-detail-fields";

describe("complete stored order details", () => {
  it("preserves every stored address field and includes missing standard fields", () => {
    expect(storedDetailFields({ block: "4", street: "12", floor: "3", notes: "" }, ["block", "street", "house", "notes"]))
      .toEqual([{ key: "block", value: "4" }, { key: "street", value: "12" }, { key: "house", value: null }, { key: "notes", value: "" }, { key: "floor", value: "3" }]);
  });
  it("preserves product ID, full name, quantity, unit price and additional stored item fields", () => {
    const item = { productId: "official-50916", nameAr: "مياه الروضتين", qty: 2, price: 1.25, size: "500ml" };
    expect(Object.fromEntries(storedDetailFields(item, ["productId", "nameAr", "qty", "price"]).map(({ key, value }) => [key, value])))
      .toEqual(item);
  });
  it("does not discard zero, false or nested stored values", () => {
    expect(detailValue(0)).toBe("0");
    expect(detailValue(false)).toBe("false");
    expect(detailValue({ floor: 3 })).toBe('{"floor":3}');
  });
});