import csv
import io

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Merchant, Order
from app.pagination import page_bounds

PAGE = 500


def merchant_revenue_csv(session: Session, since) -> str:
    """Nightly finance report: paid revenue per merchant since a date, all merchants."""
    out = io.StringIO()
    writer = csv.writer(out)
    writer.writerow(["merchant_id", "merchant", "revenue_cents"])
    page = 0
    while True:
        offset, limit = page_bounds(page, PAGE)
        rows = session.execute(
            select(Merchant.id, Merchant.name, func.coalesce(func.sum(Order.total_cents), 0))
            .outerjoin(
                Order,
                (Order.merchant_id == Merchant.id)
                & (Order.status == "paid")
                & (Order.created_at >= since),
            )
            .group_by(Merchant.id, Merchant.name)
            .order_by(Merchant.id)
            .offset(offset)
            .limit(limit)
        ).all()
        if not rows:
            break
        writer.writerows(rows)
        page += 1
    return out.getvalue()
