from datetime import datetime, timezone

from app.models import Customer, Order, OrderItem
from app.routes.orders import detail


def test_detail_includes_customer_and_items():
    order = Order(id=1, status="paid", total_cents=4500, currency="EUR",
                  created_at=datetime(2026, 1, 2, tzinfo=timezone.utc))
    order.customer = Customer(id=3, name="Ana Ruiz", email="ana@example.com")
    order.items = [OrderItem(sku="MUG-1", quantity=2, unit_price_cents=1250)]
    out = detail(order)
    assert out.customer_name == "Ana Ruiz"
    assert [i.sku for i in out.items] == ["MUG-1"]
    assert out.total == 4500
