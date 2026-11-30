import { describe, expect, it, vi } from "vitest";

vi.mock("../src/db", () => ({ prisma: { featureOverride: { findUnique: vi.fn() } } }));

import { prisma } from "../src/db";
import { canUseFeature } from "../src/entitlements";

describe("canUseFeature", () => {
  it("uses the plan when there is no override", async () => {
    vi.mocked(prisma.featureOverride.findUnique).mockResolvedValue(null);
    expect(await canUseFeature({ id: 1, plan: "team" }, "exports")).toBe(true);
    expect(await canUseFeature({ id: 1, plan: "team" }, "sso")).toBe(false);
  });

  it("lets an override win", async () => {
    vi.mocked(prisma.featureOverride.findUnique).mockResolvedValue({ accountId: 1, feature: "sso", enabled: true });
    expect(await canUseFeature({ id: 1, plan: "team" }, "sso")).toBe(true);
  });
});
