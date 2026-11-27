import { prisma } from "../db";
import { sendEmail } from "../mail";
import { invoiceTotal } from "./total";

export async function sendInvoice(invoiceId: number): Promise<void> {
  const invoice = await prisma.invoice.findUniqueOrThrow({
    where: { id: invoiceId },
    include: { lines: true, account: true },
  });
  const { subtotalCents, taxCents, totalCents } = await invoiceTotal(invoice.accountId, invoice.lines);
  await prisma.invoice.update({ where: { id: invoice.id }, data: { totalCents, taxCents, status: "open" } });
  await sendEmail(invoice.account.id, "invoice", {
    invoiceId: invoice.id,
    subtotalCents,
    taxCents,
    totalCents,
    currency: invoice.currency,
  });
}
