import { prisma } from "../db";
import type { PaymentRefunded } from "./types";

export async function handleRefund(event: PaymentRefunded): Promise<void> {
  const updated = await prisma.invoice.updateMany({
    where: { id: event.invoice_id },
    data: { paidCents: { decrement: event.amount_cents }, status: "refunded" },
  });
  if (updated.count === 0) console.warn("refund for unknown invoice", event.invoice_id);
}
