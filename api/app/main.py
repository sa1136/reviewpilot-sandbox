from fastapi import FastAPI

from app.routes import orders

app = FastAPI(title="shop api")
app.include_router(orders.router)
