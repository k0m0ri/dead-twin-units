// Billing errors are plain objects returned as results, not thrown classes.
export interface BillingError {
  kind: "invalid_request" | "payment_declined" | "upstream_failure";
  reason: string;
  httpStatus: number;
}

export type Result<T> = { ok: true; value: T } | { ok: false; error: BillingError };

export function fail(kind: BillingError["kind"], reason: string): { ok: false; error: BillingError } {
  const httpStatus = kind === "invalid_request" ? 400 : kind === "payment_declined" ? 402 : 502;
  return { ok: false, error: { kind, reason, httpStatus } };
}

export function ok<T>(value: T): { ok: true; value: T } {
  return { ok: true, value };
}
