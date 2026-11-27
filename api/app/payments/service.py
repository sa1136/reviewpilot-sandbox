from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.models import Payment
from app.payments.events import publish_payment_event


def capture(session: Session, payment: Payment) -> Payment:
    payment.status = "captured"
    payment.captured_at = datetime.now(timezone.utc)
    session.commit()
    publish_payment_event("succeeded", payment)
    return payment


def refund(session: Session, payment: Payment, amount_cents: int) -> None:
    if amount_cents <= 0 or amount_cents > payment.amount_cents:
        raise ValueError("refund must be between 1 cent and the captured amount")
    payment.status = "refunded" if amount_cents == payment.amount_cents else "partially_refunded"
    session.commit()
    publish_payment_event("refunded", payment, amount_cents=amount_cents)
