from fastapi import APIRouter
from app.services.portfolio_service import PortfolioService

router = APIRouter()

@router.get("/portfolio")
def get_portfolio():
    return PortfolioService.get_portfolio()

@router.post("/portfolio")
def add_portfolio_item(ticker: str, shares: float, price: float):
    return {"status": "success"}

@router.get("/watchlist")
def get_watchlist():
    return PortfolioService.get_watchlist()

@router.post("/watchlist")
def add_to_watchlist(ticker: str):
    return {"status": "success"}

@router.delete("/watchlist/{ticker}")
def remove_from_watchlist(ticker: str):
    return {"status": "success"}
