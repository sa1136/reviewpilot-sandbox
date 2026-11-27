import express, { type NextFunction, type Request, type Response } from "express";

import { prisma } from "../db";
import { usageReport } from "./reports";

declare module "express-serve-static-core" {
  interface Request {
    account: { id: number; plan: string };
  }
}

async function authenticate(req: Request, res: Response, next: NextFunction): Promise<void> {
  const key = req.header("x-api-key");
  const account = key ? await prisma.account.findFirst({ where: { apiKeys: { has: key }, status: "active" } }) : null;
  if (!account) {
    res.status(401).end();
    return;
  }
  req.account = account;
  next();
}

export const app = express();
app.use(express.json());
app.use(authenticate);
app.get("/reports/usage", usageReport);
