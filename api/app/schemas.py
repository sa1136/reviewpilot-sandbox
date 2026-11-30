from datetime import datetime

from pydantic import BaseModel, ConfigDict


class OrderSummaryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    status: str
    total: int
    currency: str
    created_at: datetime


class ItemOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    sku: str
    quantity: int
    unit_price_cents: int


class OrderOut(OrderSummaryOut):
    customer_name: str
    items: list[ItemOut]
