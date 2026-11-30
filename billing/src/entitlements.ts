import type { Account } from "@prisma/client";

import { prisma } from "./db";
import { PLAN_FEATURES, type Feature } from "./features";

/** Whether the account can use a feature. A per account override (set by sales in the admin
 * tool) wins over the plan. */
export async function canUseFeature(account: Pick<Account, "id" | "plan">, feature: Feature): Promise<boolean> {
  const override = await prisma.featureOverride.findUnique({
    where: { accountId_feature: { accountId: account.id, feature } },
  });
  if (override) return override.enabled;
  return PLAN_FEATURES[account.plan]?.includes(feature) ?? false;
}
