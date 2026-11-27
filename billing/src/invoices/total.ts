export interface LineAmount {
  amountCents: number;
}

/** Sum of the invoice's line amounts, in cents. */
export function invoiceTotal(lines: LineAmount[]): number {
  return lines.reduce((sum, line) => sum + line.amountCents, 0);
}
