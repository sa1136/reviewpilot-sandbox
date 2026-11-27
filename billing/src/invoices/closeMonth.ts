import { prisma } from "../db";
import { overageLine, type LineInput } from "./overage";

const PLAN_FEE_CENTS: Record<string, number> = { free: 0, team: 9_900, business: 49_900, enterprise: 199_900 };

/** Build one account's invoice for the month that starts at `periodStart`. Called by the
 * monthly queue worker, one message per account. */
export async function closeAccountMonth(accountId: number, periodStart: Date, periodEnd: Date): Promise<number> {
  const account = await prisma.account.findUniqueOrThrow({ where: { id: accountId } });
  const apiPrice = await prisma.price.findUniqueOrThrow({ where: { code: "api_call" } });
  const usage = await prisma.usageEvent.aggregate({
    where: { accountId, priceId: apiPrice.id, occurredAt: { gte: periodStart, lt: periodEnd } },
    _sum: { quantity: true },
  });
  const lines: LineInput[] = [
    { description: `${account.plan} plan`, quantity: 1, amountCents: PLAN_FEE_CENTS[account.plan] ?? 0 },
  ];
  const overage = overageLine(account, usage._sum.quantity ?? 0, apiPrice);
  if (overage) lines.push(overage);
  const invoice = await prisma.invoice.create({
    data: {
      accountId,
      status: "draft",
      totalCents: 0,
      currency: apiPrice.currency,
      periodStart,
      periodEnd,
      lines: { create: lines },
    },
  });
  return invoice.id;
}
