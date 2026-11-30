from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload, selectinload

from app.db import get_session
from app.models import Order
from app.pagination import page_bounds
from app.schemas import ItemOut, OrderOut, OrderSummaryOut

router = APIRouter()


def summary(order: Order) -> OrderSummaryOut:
    return OrderSummaryOut(
        id=order.id,
        status=order.status,
        total=order.total_cents,
        currency=order.currency,
        created_at=order.created_at,
    )


def detail(order: Order) -> OrderOut:
    return OrderOut(
        **summary(order).model_dump(),
        customer_name=order.customer.name,
        items=[ItemOut.model_validate(item) for item in order.items],
    )


@router.get("/merchants/{merchant_id}/orders", response_model=list[OrderOut])
def list_orders(
    merchant_id: int,
    page: int = Query(0, ge=0),
    size: int = Query(50, ge=1, le=200),
    session: Session = Depends(get_session),
):
    offset, limit = page_bounds(page, size)
    orders = session.scalars(
        select(Order)
        .options(joinedload(Order.customer), selectinload(Order.items))
        .where(Order.merchant_id == merchant_id)
        .order_by(Order.created_at.desc(), Order.id.desc())
        .offset(offset)
        .limit(limit)
    )
    return [detail(o) for o in orders]


@router.get("/orders/{order_id}", response_model=OrderSummaryOut)
def get_order(order_id: int, session: Session = Depends(get_session)):
    order = session.get(Order, order_id)
    if order is None:
        raise HTTPException(status_code=404)
    return summary(order)
