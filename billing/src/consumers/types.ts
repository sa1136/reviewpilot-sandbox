export interface PaymentRefunded {
  type: "payment.refunded";
  payment_id: number;
  invoice_id: number;
  amount_cents: number;
  currency: string;
  occurred_at: string | null;
}

export type PaymentEvent = PaymentRefunded | { type: string };
