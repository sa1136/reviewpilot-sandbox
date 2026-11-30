import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../src/db", () => ({
  prisma: {
    account: { findMany: vi.fn() },
    usageEvent: { aggregate: vi.fn() },
  },
}));
vi.mock("../src/mail", () => ({ sendEmail: vi.fn() }));

import { prisma } from "../src/db";
import { sendUsageDigests } from "../src/jobs/usageDigest";
import { sendEmail } from "../src/mail";

describe("sendUsageDigests", () => {
  beforeEach(() => vi.clearAllMocks());

  it("emails each active account its weekly calls", async () => {
    vi.mocked(prisma.account.findMany).mockResolvedValue([{ id: 1, name: "Acme" }] as never);
    vi.mocked(prisma.usageEvent.aggregate).mockResolvedValue({ _sum: { quantity: 1234 } } as never);
    const now = new Date("2026-11-23T08:00:00Z");
    expect(await sendUsageDigests(now)).toBe(1);
    expect(sendEmail).toHaveBeenCalledWith(1, "usage-digest", {
      name: "Acme",
      calls: 1234,
      since: "2026-11-16T08:00:00.000Z",
    });
  });
});
