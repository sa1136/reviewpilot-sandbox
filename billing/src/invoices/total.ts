import { prisma } from "../db";

export interface LineAmount {
  amountCents: number;
}

export interface InvoiceTotals {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
}

/** Line amounts plus the account's sales tax (rounded to the nearest cent), in cents. */
export async function invoiceTotal(accountId: number, lines: LineAmount[]): Promise<InvoiceTotals> {
  const subtotalCents = lines.reduce((sum, line) => sum + line.amountCents, 0);
  const rate = await prisma.taxRate.findUnique({ where: { accountId } });
  const taxCents = Math.round((subtotalCents * (rate?.basisPoints ?? 0)) / 10_000);
  return { subtotalCents, taxCents, totalCents: subtotalCents + taxCents };
}
