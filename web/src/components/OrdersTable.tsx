import { useEffect, useState } from "react";

import { fetchOrders } from "../api/client";
import type { OrderSummary } from "../api/types";
import { OrderRow } from "./OrderRow";

export function OrdersTable({ merchantId }: { merchantId: number }) {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    fetchOrders(merchantId, page).then(setOrders).catch(console.error);
  }, [merchantId, page]);

  return (
    <>
      <table>
        <tbody>
          {orders.map((o) => (
            <OrderRow key={o.id} order={o} />
          ))}
        </tbody>
      </table>
      <button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
      <button disabled={orders.length < 50} onClick={() => setPage(page + 1)}>Next</button>
    </>
  );
}
