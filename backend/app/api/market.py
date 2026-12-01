from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.database.connection import get_db
from app.services.stock_service import StockService
from app.schemas.stock import StockResponse, MarketIndexResponse

router = APIRouter(prefix="/market", tags=["Market"])

@router.get("/indices", response_model=List[MarketIndexResponse])
def get_indices(db: Session = Depends(get_db)):
    """
    Get live market indices quotes (NIFTY 50, SENSEX, NASDAQ, S&P 500).
    """
    return StockService.get_market_indices(db)

@router.get("/gainers", response_model=List[StockResponse])
def get_gainers(db: Session = Depends(get_db)):
    """
    Get top daily gainers from live market data.
    """
    return StockService.get_gainers(db)

@router.get("/losers", response_model=List[StockResponse])
def get_losers(db: Session = Depends(get_db)):
    """
    Get top daily losers from live market data.
    """
    return StockService.get_losers(db)

@router.get("/active", response_model=List[StockResponse])
def get_active(db: Session = Depends(get_db)):
    """
    Get most active stocks by trading volume.
    """
    return StockService.get_active(db)
