import { Prisma } from "@prisma/client";

import { prisma } from "../db";
import type { PaymentSucceeded } from "./types";

/** Add a captured payment to its invoice and mark the invoice paid once it is covered.
 * Safe to run twice for the same payment: payment_id is unique in invoice_payments, so a repeat
 * fails the insert and the whole transaction (including the increment) rolls back. */
export async function handlePaymentSucceeded(event: PaymentSucceeded): Promise<void> {
  try {
    await prisma.$transaction(async (tx) => {
      const invoice = await tx.invoice.update({
        where: { id: event.invoice_id },
        data: { paidCents: { increment: event.amount_cents } },
      });
      await tx.invoicePayment.create({
        data: { paymentId: event.payment_id, invoiceId: invoice.id, amountCents: event.amount_cents },
      });
      if (invoice.paidCents >= invoice.totalCents) {
        await tx.invoice.update({
          where: { id: invoice.id },
          data: { status: "paid", paidAt: event.occurred_at ? new Date(event.occurred_at) : new Date() },
        });
      }
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") return; // already recorded
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      console.warn("payment for unknown invoice", event.invoice_id);
      return;
    }
    throw err;
  }
}
