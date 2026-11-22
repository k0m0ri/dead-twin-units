import { calculateOrderTotal, type OrderLine } from "orders-api";
import { fail, ok, type Result } from "./lib/errors";
import { Logger } from "./lib/logger";

export interface Invoice {
  invoiceNumber: string;
  customerId: string;
  net: number;
  tax: number;
  gross: number;
}

const logger = new Logger("billing");

/**
 * Builds an invoice from order lines. Net comes from orders-api's total;
 * tax is applied on top and rounded to the nearest minor unit.
 */
export function createInvoice(
  customerId: string,
  lines: OrderLine[],
  options: { discountPercent?: number; taxRate?: number; sequence?: number } = {},
): Result<Invoice> {
  const { discountPercent = 0, taxRate = 0.2, sequence = 1 } = options;
  if (!customerId) return fail("invalid_request", "customerId is required");
  if (lines.length === 0) return fail("invalid_request", "an invoice needs at least one line");

  let net: number;
  try {
    net = calculateOrderTotal(lines, discountPercent).total;
  } catch (err) {
    logger.error("order total rejected", err);
    return fail("invalid_request", err instanceof Error ? err.message : String(err));
  }

  const tax = Math.round(net * taxRate);
  const invoice: Invoice = {
    invoiceNumber: `INV-${String(sequence).padStart(6, "0")}`,
    customerId,
    net,
    tax,
    gross: net + tax,
  };
  logger.info("invoice created", invoice.invoiceNumber, `gross=${invoice.gross}`);
  return ok(invoice);
}
