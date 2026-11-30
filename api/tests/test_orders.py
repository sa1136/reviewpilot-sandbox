from datetime import datetime, timezone

from app.models import Order
from app.routes.orders import summary


def test_summary_maps_total_cents():
    order = Order(id=1, status="paid", total_cents=4500, currency="EUR",
                  created_at=datetime(2026, 1, 2, tzinfo=timezone.utc))  # fmt: skip
    out = summary(order)
    assert out.total_cents == 4500
    assert out.currency == "EUR"
