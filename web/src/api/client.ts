import type { OrderSummary } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "/api";

export async function fetchOrders(merchantId: number, page = 0): Promise<OrderSummary[]> {
  const resp = await fetch(`${BASE}/merchants/${merchantId}/orders?page=${page}&size=50`);
  if (!resp.ok) throw new Error(`orders: ${resp.status}`);
  return (await resp.json()) as OrderSummary[];
}
