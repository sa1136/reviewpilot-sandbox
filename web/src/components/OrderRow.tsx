import type { OrderSummary } from "../api/types";
import { formatMoney } from "../money";

export function OrderRow({ order }: { order: OrderSummary }) {
  return (
    <tr>
      <td>#{order.id}</td>
      <td>{new Date(order.created_at).toLocaleDateString()}</td>
      <td>{order.status}</td>
      <td className="num">{formatMoney(order.total, order.currency)}</td>
    </tr>
  );
}
