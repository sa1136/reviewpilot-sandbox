import type { Account, Price } from "@prisma/client";

import { canUseFeature } from "../entitlements";
import { PLAN_LIMITS } from "../features";

export interface LineInput {
  description: string;
  quantity: number;
  amountCents: number;
}

/** The overage line for API calls above the plan's included amount, or null. */
export function overageLine(account: Pick<Account, "id" | "plan">, calls: number, price: Price): LineInput | null {
  const included = PLAN_LIMITS[account.plan]?.includedCalls ?? 0;
  const unlimited = canUseFeature(account, "unlimited_api_calls");
  const billable = calls > included && !unlimited;
  if (!billable) return null;
  const extra = calls - included;
  return { description: "API calls over plan", quantity: extra, amountCents: extra * price.unitAmountCents };
}
