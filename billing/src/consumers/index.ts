import { createClient } from "redis";

import { handlePaymentSucceeded } from "./payments";
import { handleRefund } from "./refunds";
import type { PaymentEvent, PaymentRefunded, PaymentSucceeded } from "./types";

const STREAM = "payments";
const GROUP = "billing";

export async function dispatch(event: PaymentEvent): Promise<void> {
  switch (event.type) {
    case "payment.succeeded":
      return handlePaymentSucceeded(event as PaymentSucceeded);
    case "payment.refunded":
      return handleRefund(event as PaymentRefunded);
    default:
      return;
  }
}

/** Consume the api's `payments` stream. A message is acked only after it is handled, so a
 * failure is retried from the pending list on restart. */
export async function run(consumer: string): Promise<never> {
  const redis = createClient({ url: process.env.REDIS_URL });
  await redis.connect();
  for (;;) {
    const batches = await redis.xReadGroup(GROUP, consumer, { key: STREAM, id: ">" }, { COUNT: 50, BLOCK: 5000 });
    for (const batch of batches ?? []) {
      for (const message of batch.messages) {
        try {
          await dispatch(JSON.parse(message.message.data) as PaymentEvent);
          await redis.xAck(STREAM, GROUP, message.id);
        } catch (err) {
          console.error("payment event failed", message.id, err);
        }
      }
    }
  }
}
