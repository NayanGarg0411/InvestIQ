from pydantic import BaseModel
from typing import List

class HoldingResponse(BaseModel):
    ticker: str
    shares: float
    average_price: float
    current_price: float
    total_value: float
    profit_loss: float

class PortfolioResponse(BaseModel):
    id: int
    name: str
    total_value: float
    holdings: List[HoldingResponse]

class WatchlistResponse(BaseModel):
    id: int
    ticker: str
    name: str
    current_price: float
