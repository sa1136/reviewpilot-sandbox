export const FEATURES = ["usage_reports", "exports", "sso", "unlimited_api_calls"] as const;
export type Feature = (typeof FEATURES)[number];

export const PLAN_FEATURES: Record<string, readonly Feature[]> = {
  free: [],
  team: ["usage_reports", "exports"],
  business: ["usage_reports", "exports", "sso"],
  enterprise: ["usage_reports", "exports", "sso", "unlimited_api_calls"],
};

export interface PlanLimits {
  includedCalls: number;
}

export const PLAN_LIMITS: Record<string, PlanLimits> = {
  free: { includedCalls: 10_000 },
  team: { includedCalls: 250_000 },
  business: { includedCalls: 2_000_000 },
  enterprise: { includedCalls: 2_000_000 },
};
