from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class StockResponse(BaseModel):
    id: Optional[int] = None
    ticker: str
    name: str
    exchange: str = "NSE"
    sector: str = "Technology"
    industry: str = "General"
    currency: str = "INR"
    
    currentPrice: float = Field(alias="current_price", default=0.0)
    previousClose: float = Field(alias="previous_close", default=0.0)
    change: float = 0.0
    changePercent: float = Field(alias="change_percent", default=0.0)
    dayHigh: float = Field(alias="day_high", default=0.0)
    dayLow: float = Field(alias="day_low", default=0.0)
    weekHigh52: float = Field(alias="week_high_52", default=0.0)
    weekLow52: float = Field(alias="week_low_52", default=0.0)
    volume: float = 0.0
    avgVolume: float = Field(alias="avg_volume", default=0.0)
    marketCap: float = Field(alias="market_cap", default=0.0)
    
    pe: float = Field(alias="pe_ratio", default=0.0)
    eps: float = 0.0
    dividend: float = 0.0
    beta: float = 1.0
    description: str = ""
    
    isLive: bool = Field(alias="is_live", default=True)
    dataSource: str = Field(alias="data_source", default="Yahoo Finance (yfinance)")
    lastUpdated: Optional[datetime] = Field(alias="last_updated", default=None)

    class Config:
        populate_by_name = True
        from_attributes = True


class PriceHistoryItem(BaseModel):
    date: str
    open: float
    high: float
    low: float
    close: float
    volume: float
    isLive: bool = Field(alias="is_live", default=True)
    dataSource: str = Field(alias="data_source", default="Yahoo Finance (yfinance)")

    class Config:
        populate_by_name = True
        from_attributes = True


class PriceHistoryResponse(BaseModel):
    ticker: str
    timeframe: str = "30D"
    history: List[PriceHistoryItem]
    isLive: bool = True
    dataSource: str = "Yahoo Finance (yfinance)"


class MarketIndexResponse(BaseModel):
    ticker: str
    name: str
    value: float
    change: float
    changePercent: float = Field(alias="change_percent", default=0.0)
    region: str = "India"
    isLive: bool = Field(alias="is_live", default=True)
    dataSource: str = Field(alias="data_source", default="Yahoo Finance (yfinance)")
    lastUpdated: Optional[datetime] = Field(alias="last_updated", default=None)

    class Config:
        populate_by_name = True
        from_attributes = True


class IngestionStatusResponse(BaseModel):
    status: str
    symbols_updated: int
    data_source: str
    timestamp: datetime
    message: str
