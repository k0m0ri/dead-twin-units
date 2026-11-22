import { createInvoice } from "./billing";
import { Logger } from "./lib/logger";

describe("createInvoice", () => {
  it("builds an invoice from the orders-api total plus tax", () => {
    const result = createInvoice(
      "cust-42",
      [
        { sku: "A-1", quantity: 2, unitPrice: 1250 },
        { sku: "B-2", quantity: 1, unitPrice: 499 },
      ],
      { discountPercent: 10, sequence: 7 },
    );
    expect(result).toEqual({
      ok: true,
      value: { invoiceNumber: "INV-000007", customerId: "cust-42", net: 2700, tax: 540, gross: 3240 },
    });
  });

  it("returns an invalid_request error for an empty order", () => {
    const result = createInvoice("cust-42", []);
    expect(result).toMatchObject({ ok: false, error: { kind: "invalid_request", httpStatus: 400 } });
  });

  it("maps orders-api validation failures to invalid_request", () => {
    const result = createInvoice("cust-42", [{ sku: "A-1", quantity: -1, unitPrice: 100 }]);
    expect(result).toMatchObject({ ok: false, error: { kind: "invalid_request" } });
  });
});

describe("Logger", () => {
  it("writes plain-text lines", () => {
    const lines: string[] = [];
    new Logger("billing", (l) => lines.push(l)).info("paid", "INV-000001");
    expect(lines[0]).toMatch(/^\S+ \[INFO\] billing: paid INV-000001$/);
  });
});
