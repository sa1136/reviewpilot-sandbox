import { prisma } from "../db";
import { sendEmail } from "../mail";

const WEEK_MS = 7 * 24 * 3600 * 1000;

/** Weekly usage digest: API calls in the last 7 days, emailed to every active account. */
export async function sendUsageDigests(now = new Date()): Promise<number> {
  const since = new Date(now.getTime() - WEEK_MS);
  const accounts = await prisma.account.findMany({
    where: { status: "active" },
    select: { id: true, name: true },
  });
  const digests = await Promise.all(
    accounts.map(async (account) => {
      const usage = await prisma.usageEvent.aggregate({
        where: { accountId: account.id, occurredAt: { gte: since, lt: now } },
        _sum: { quantity: true },
      });
      return { account, calls: usage._sum.quantity ?? 0 };
    }),
  );
  for (const { account, calls } of digests) {
    await sendEmail(account.id, "usage-digest", { name: account.name, calls, since: since.toISOString() });
  }
  return digests.length;
}
