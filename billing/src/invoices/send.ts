import { prisma } from "../db";
import { sendEmail } from "../mail";
import { invoiceTotal } from "./total";

export async function sendInvoice(invoiceId: number): Promise<void> {
  const invoice = await prisma.invoice.findUniqueOrThrow({
    where: { id: invoiceId },
    include: { lines: true, account: true },
  });
  const total = invoiceTotal(invoice.lines);
  await prisma.invoice.update({ where: { id: invoice.id }, data: { totalCents: total, status: "open" } });
  await sendEmail(invoice.account.id, "invoice", { invoiceId: invoice.id, totalCents: total, currency: invoice.currency });
}
