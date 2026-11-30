import type { Request, Response } from "express";

import { prisma } from "../db";
import { canUseFeature } from "../entitlements";

export async function usageReport(req: Request, res: Response): Promise<void> {
  const account = req.account;
  if (!(await canUseFeature(account, "usage_reports"))) {
    res.status(403).json({ error: "Usage reports are not included in your plan" });
    return;
  }
  const since = new Date(Date.now() - 30 * 24 * 3600 * 1000);
  const rows = await prisma.usageEvent.groupBy({
    by: ["priceId"],
    where: { accountId: account.id, occurredAt: { gte: since } },
    _sum: { quantity: true },
  });
  res.json({ since, rows });
}
