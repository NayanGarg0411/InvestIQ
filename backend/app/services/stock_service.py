import logging
from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.stock import Stock, PriceHistory, MarketIndex
from app.schemas.stock import StockResponse, PriceHistoryResponse, PriceHistoryItem, MarketIndexResponse
from app.services.market_data_provider import MarketDataProvider, TRACKED_TICKERS, TRACKED_INDICES
from app.database.connection import SessionLocal

logger = logging.getLogger(__name__)

# Fallback dataset (only used if database is empty and network is offline)
OFFLINE_FALLBACK_STOCKS = [
    {"ticker": "TCS", "name": "Tata Consultancy Services", "exchange": "NSE", "sector": "Technology", "industry": "IT Services", "currency": "INR", "current_price": 3421.55, "previous_close": 3388.20, "change": 33.35, "change_percent": 0.98, "day_high": 3445.00, "day_low": 3395.10, "week_high_52": 4258.00, "week_low_52": 3056.00, "volume": 2845000, "avg_volume": 3200000, "market_cap": 12480000000000, "pe_ratio": 29.8, "eps": 114.82, "dividend": 1.18, "beta": 0.72, "description": "Tata Consultancy Services is a global IT leader.", "is_live": False, "data_source": "Offline Fallback"},
    {"ticker": "INFY", "name": "Infosys Limited", "exchange": "NSE", "sector": "Technology", "industry": "IT Services", "currency": "INR", "current_price": 1856.30, "previous_close": 1878.45, "change": -22.15, "change_percent": -1.18, "day_high": 1882.00, "day_low": 1848.50, "week_high_52": 1963.00, "week_low_52": 1358.00, "volume": 5120000, "avg_volume": 4800000, "market_cap": 7710000000000, "pe_ratio": 28.2, "eps": 65.82, "dividend": 2.05, "beta": 0.85, "description": "Infosys is a digital services leader.", "is_live": False, "data_source": "Offline Fallback"},
    {"ticker": "RELIANCE", "name": "Reliance Industries", "exchange": "NSE", "sector": "Energy", "industry": "Conglomerate", "currency": "INR", "current_price": 2934.70, "previous_close": 2918.55, "change": 16.15, "change_percent": 0.55, "day_high": 2952.00, "day_low": 2910.30, "week_high_52": 3217.00, "week_low_52": 2220.00, "volume": 8940000, "avg_volume": 7500000, "market_cap": 19850000000000, "pe_ratio": 27.5, "eps": 106.72, "dividend": 0.35, "beta": 0.88, "description": "Reliance is a diversified conglomerate.", "is_live": False, "data_source": "Offline Fallback"},
    {"ticker": "HDFCBANK", "name": "HDFC Bank", "exchange": "NSE", "sector": "Banking & Finance", "industry": "Private Banking", "currency": "INR", "current_price": 1678.90, "previous_close": 1652.30, "change": 26.60, "change_percent": 1.61, "day_high": 1685.00, "day_low": 1650.00, "week_high_52": 1794.00, "week_low_52": 1363.00, "volume": 12300000, "avg_volume": 10500000, "market_cap": 12750000000000, "pe_ratio": 19.8, "eps": 84.79, "dividend": 1.12, "beta": 0.92, "description": "HDFC Bank is India's largest private bank.", "is_live": False, "data_source": "Offline Fallback"},
    {"ticker": "NVDA", "name": "NVIDIA Corporation", "exchange": "NASDAQ", "sector": "Technology", "industry": "Semiconductors", "currency": "USD", "current_price": 124.58, "previous_close": 121.40, "change": 3.18, "change_percent": 2.62, "day_high": 126.00, "day_low": 120.80, "week_high_52": 140.76, "week_low_52": 39.23, "volume": 312000000, "avg_volume": 290000000, "market_cap": 3060000000000, "pe_ratio": 65.8, "eps": 1.89, "dividend": 0.02, "beta": 1.68, "description": "NVIDIA leads AI and GPU computing.", "is_live": False, "data_source": "Offline Fallback"}
]

class StockService:
    @staticmethod
    def get_all_stocks(db: Session) -> List[StockResponse]:
        """
        Fetch all stocks from database. If empty, triggers on-demand live yfinance fetch.
        """
        stocks = db.query(Stock).all()
        if not stocks:
            # On-demand populate
            results = []
            for ticker in TRACKED_TICKERS.keys():
                quote = MarketDataProvider.fetch_stock_quote(ticker)
                if quote:
                    stock_obj = Stock(**quote)
                    db.add(stock_obj)
                    results.append(StockResponse(**quote))
            if results:
                db.commit()
                return results
            # Explicit fallback if network is unavailable
            return [StockResponse(**s) for s in OFFLINE_FALLBACK_STOCKS]

        return [StockResponse.model_validate(s) for s in stocks]

    @staticmethod
    def get_stock(ticker: str, db: Session) -> Optional[StockResponse]:
        """
        Fetch details for a single ticker.
        """
        clean = ticker.upper()
        stock = db.query(Stock).filter(Stock.ticker == clean).first()
        if stock:
            return StockResponse.model_validate(stock)

        # Try live fetch
        quote = MarketDataProvider.fetch_stock_quote(clean)
        if quote:
            stock = Stock(**quote)
            db.add(stock)
            db.commit()
            return StockResponse(**quote)

        # Check fallback
        fallback = next((s for s in OFFLINE_FALLBACK_STOCKS if s["ticker"] == clean), None)
        if fallback:
            return StockResponse(**fallback)

        return None

    @staticmethod
    def search_stocks(query: str, db: Session) -> List[StockResponse]:
        """
        Search stocks by ticker, name, or sector.
        """
        q = f"%{query}%"
        stocks = db.query(Stock).filter(
            (Stock.ticker.ilike(q)) |
            (Stock.name.ilike(q)) |
            (Stock.sector.ilike(q))
        ).all()

        if stocks:
            return [StockResponse.model_validate(s) for s in stocks]

        # Search fallback
        return [
            StockResponse(**s) for s in OFFLINE_FALLBACK_STOCKS
            if query.lower() in s["ticker"].lower() or query.lower() in s["name"].lower()
        ]

    @staticmethod
    def get_price_history(ticker: str, range_period: str, db: Session) -> PriceHistoryResponse:
        """
        Return the 30-day (or specified range) historical OHLCV data stored in PostgreSQL/SQLite.
        """
        clean = ticker.upper()
        stock = db.query(Stock).filter(Stock.ticker == clean).first()
        
        # Period mapping
        period_map = {"1D": "1d", "1W": "5d", "1M": "1mo", "3M": "3mo", "6M": "6mo", "1Y": "1y", "3Y": "3y", "5Y": "5y"}
        yf_period = period_map.get(range_period, "1mo")

        if stock:
            history = db.query(PriceHistory).filter(PriceHistory.stock_id == stock.id).order_by(PriceHistory.date.asc()).all()
            if history and len(history) >= 5:
                return PriceHistoryResponse(
                    ticker=clean,
                    timeframe=range_period,
                    history=[PriceHistoryItem.model_validate(h) for h in history],
                    isLive=True,
                    dataSource="Yahoo Finance (PostgreSQL)"
                )

        # If not cached in DB or requested larger range, fetch directly from yfinance
        candles = MarketDataProvider.fetch_historical_data(clean, period=yf_period, interval="1d")
        if candles:
            return PriceHistoryResponse(
                ticker=clean,
                timeframe=range_period,
                history=[PriceHistoryItem(**c) for c in candles],
                isLive=True,
                dataSource="Yahoo Finance (Live)"
            )

        # Fallback simulated history with explicit fallback tag
        from app.services.market_data_provider import TRACKED_TICKERS
        base_price = 1000.0
        if stock:
            base_price = stock.current_price

        fallback_items = []
        for i in range(30, 0, -1):
            date_str = f"2026-09-{30-i+1:02d}"
            p = base_price * (1 + (i % 5 - 2) * 0.01)
            fallback_items.append(PriceHistoryItem(
                date=date_str,
                open=round(p * 0.99, 2),
                high=round(p * 1.02, 2),
                low=round(p * 0.98, 2),
                close=round(p, 2),
                volume=1500000.0,
                is_live=False,
                data_source="Fallback Data"
            ))

        return PriceHistoryResponse(
            ticker=clean,
            timeframe="30D",
            history=fallback_items,
            isLive=False,
            dataSource="Fallback Data (Offline)"
        )

    @staticmethod
    def get_market_indices(db: Session) -> List[MarketIndexResponse]:
        """
        Fetch major indices from DB or live provider.
        """
        indices = db.query(MarketIndex).all()
        if indices:
            return [MarketIndexResponse.model_validate(idx) for idx in indices]

        live_indices = MarketDataProvider.fetch_market_indices()
        if live_indices:
            return [MarketIndexResponse(**idx) for idx in live_indices]

        # Explicit fallback
        return [
            MarketIndexResponse(ticker="NIFTY50", name="NIFTY 50", value=24847.50, change=187.45, change_percent=0.76, region="India", is_live=False, data_source="Fallback Data"),
            MarketIndexResponse(ticker="SENSEX", name="SENSEX", value=81523.16, change=-142.34, change_percent=-0.17, region="India", is_live=False, data_source="Fallback Data"),
            MarketIndexResponse(ticker="NASDAQ", name="NASDAQ", value=17918.48, change=156.28, change_percent=0.88, region="US", is_live=False, data_source="Fallback Data"),
            MarketIndexResponse(ticker="SPX", name="S&P 500", value=5648.40, change=23.72, change_percent=0.42, region="US", is_live=False, data_source="Fallback Data")
        ]

    @staticmethod
    def get_gainers(db: Session, limit: int = 5) -> List[StockResponse]:
        stocks = StockService.get_all_stocks(db)
        return sorted([s for s in stocks if s.changePercent > 0], key=lambda x: x.changePercent, reverse=True)[:limit]

    @staticmethod
    def get_losers(db: Session, limit: int = 5) -> List[StockResponse]:
        stocks = StockService.get_all_stocks(db)
        return sorted([s for s in stocks if s.changePercent < 0], key=lambda x: x.changePercent)[:limit]

    @staticmethod
    def get_active(db: Session, limit: int = 5) -> List[StockResponse]:
        stocks = StockService.get_all_stocks(db)
        return sorted(stocks, key=lambda x: x.volume, reverse=True)[:limit]
