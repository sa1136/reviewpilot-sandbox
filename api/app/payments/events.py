import json
import os

import redis

_redis = redis.Redis.from_url(os.environ.get("REDIS_URL", "redis://localhost:6379/0"))

STREAM = "payments"


def payment_event(kind: str, payment, amount_cents: int | None = None) -> dict:
    return {
        "type": f"payment.{kind}",
        "payment_id": payment.id,
        "invoice_id": payment.invoice_id,
        "amount_cents": payment.amount_cents if amount_cents is None else amount_cents,
        "currency": payment.currency,
        "occurred_at": payment.captured_at.isoformat() if payment.captured_at else None,
    }


def publish_payment_event(kind: str, payment, amount_cents: int | None = None) -> None:
    """Append to the `payments` Redis stream. Billing consumes it (billing/src/consumers)."""
    _redis.xadd(STREAM, {"data": json.dumps(payment_event(kind, payment, amount_cents))})
