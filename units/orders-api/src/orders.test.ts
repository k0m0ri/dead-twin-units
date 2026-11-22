import { describe, expect, it } from "vitest";
import { ValidationError } from "./lib/errors.js";
import { createLogger } from "./lib/logger.js";
import { calculateOrderTotal } from "./orders.js";

describe("calculateOrderTotal", () => {
  it("sums lines and applies the discount", () => {
    const total = calculateOrderTotal(
      [
        { sku: "A-1", quantity: 2, unitPrice: 1250 },
        { sku: "B-2", quantity: 1, unitPrice: 499 },
      ],
      10,
    );
    expect(total).toEqual({ subtotal: 2999, discount: 299, total: 2700 });
  });

  it("returns zeros for an empty order", () => {
    expect(calculateOrderTotal([])).toEqual({ subtotal: 0, discount: 0, total: 0 });
  });

  it("rejects invalid input with a ValidationError", () => {
    expect(() => calculateOrderTotal([{ sku: "A-1", quantity: 0, unitPrice: 100 }])).toThrow(
      ValidationError,
    );
    expect(() => calculateOrderTotal([], 150)).toThrow(/discountPercent/);
  });
});

describe("createLogger", () => {
  it("writes one JSON object per line", () => {
    const lines: string[] = [];
    createLogger({ unit: "orders-api" }, (l) => lines.push(l)).log("info", "hello", { id: 7 });
    expect(JSON.parse(lines[0]!)).toMatchObject({ level: "info", msg: "hello", unit: "orders-api", id: 7 });
  });
});
