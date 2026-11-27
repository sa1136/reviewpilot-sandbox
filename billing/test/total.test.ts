import { describe, expect, it } from "vitest";

import { invoiceTotal } from "../src/invoices/total";

describe("invoiceTotal", () => {
  it("sums line amounts", () => {
    expect(invoiceTotal([{ amountCents: 9_900 }, { amountCents: 20_000 }])).toBe(29_900);
  });
});
