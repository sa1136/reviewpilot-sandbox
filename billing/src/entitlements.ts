import type { Account } from "@prisma/client";

import { PLAN_FEATURES, type Feature } from "./features";

/** Whether the account's plan includes a feature. */
export function canUseFeature(account: Pick<Account, "plan">, feature: Feature): boolean {
  return PLAN_FEATURES[account.plan]?.includes(feature) ?? false;
}
