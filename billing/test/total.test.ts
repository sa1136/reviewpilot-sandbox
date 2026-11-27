import { describe, expect, it, vi } from "vitest";

vi.mock("../src/db", () => ({ prisma: { taxRate: { findUnique: vi.fn() } } }));

import { prisma } from "../src/db";
import { invoiceTotal } from "../src/invoices/total";

describe("invoiceTotal", () => {
  it("has no tax when the account has no tax rate", async () => {
    vi.mocked(prisma.taxRate.findUnique).mockResolvedValue(null);
    expect(await invoiceTotal(1, [{ amountCents: 9_900 }, { amountCents: 20_000 }])).toEqual({
      subtotalCents: 29_900,
      taxCents: 0,
      totalCents: 29_900,
    });
  });

  it("adds tax rounded to the nearest cent", async () => {
    vi.mocked(prisma.taxRate.findUnique).mockResolvedValue({ accountId: 1, basisPoints: 825 });
    expect(await invoiceTotal(1, [{ amountCents: 9_900 }])).toEqual({
      subtotalCents: 9_900,
      taxCents: 817,
      totalCents: 10_717,
    });
  });
});
