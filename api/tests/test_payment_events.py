from datetime import datetime, timezone

from app.models import Payment
from app.payments.events import payment_event


def test_payment_event_shape():
    p = Payment(id=9, invoice_id=77, amount_cents=4500, currency="EUR", status="captured",
                captured_at=datetime(2026, 1, 2, tzinfo=timezone.utc))
    assert payment_event("succeeded", p) == {
        "type": "payment.succeeded",
        "payment_id": 9,
        "invoice_id": 77,
        "amount_cents": 4500,
        "currency": "EUR",
        "occurred_at": "2026-01-02T00:00:00+00:00",
    }


def test_refund_amount_override():
    p = Payment(id=9, invoice_id=77, amount_cents=4500, currency="EUR", status="captured", captured_at=None)
    assert payment_event("refunded", p, amount_cents=500)["amount_cents"] == 500
