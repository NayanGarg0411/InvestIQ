import yfinance as yf
from typing import Dict, List, Optional, Any
from datetime import datetime, timedelta
import logging

logger = logging.getLogger(__name__)

# Canonical Stock Directory with exchange mappings
TRACKED_TICKERS = {
    # Indian NSE Stocks
    "TCS": {"yf_symbol": "TCS.NS", "name": "Tata Consultancy Services", "exchange": "NSE", "sector": "Technology", "industry": "IT Services", "currency": "INR"},
    "INFY": {"yf_symbol": "INFY.NS", "name": "Infosys Limited", "exchange": "NSE", "sector": "Technology", "industry": "IT Services", "currency": "INR"},
    "RELIANCE": {"yf_symbol": "RELIANCE.NS", "name": "Reliance Industries", "exchange": "NSE", "sector": "Energy", "industry": "Conglomerate", "currency": "INR"},
    "HDFCBANK": {"yf_symbol": "HDFCBANK.NS", "name": "HDFC Bank", "exchange": "NSE", "sector": "Banking & Finance", "industry": "Private Banking", "currency": "INR"},
    "ICICIBANK": {"yf_symbol": "ICICIBANK.NS", "name": "ICICI Bank", "exchange": "NSE", "sector": "Banking & Finance", "industry": "Private Banking", "currency": "INR"},
    "ITC": {"yf_symbol": "ITC.NS", "name": "ITC Limited", "exchange": "NSE", "sector": "FMCG", "industry": "Diversified FMCG", "currency": "INR"},
    "WIPRO": {"yf_symbol": "WIPRO.NS", "name": "Wipro Limited", "exchange": "NSE", "sector": "Technology", "industry": "IT Services", "currency": "INR"},
    "HINDUNILVR": {"yf_symbol": "HINDUNILVR.NS", "name": "Hindustan Unilever", "exchange": "NSE", "sector": "FMCG", "industry": "Consumer Goods", "currency": "INR"},
    "BHARTIARTL": {"yf_symbol": "BHARTIARTL.NS", "name": "Bharti Airtel", "exchange": "NSE", "sector": "Telecommunications", "industry": "Telecom Services", "currency": "INR"},
    "TATAMOTORS": {"yf_symbol": "MARUTI.NS", "name": "Tata Motors / Auto Sector", "exchange": "NSE", "sector": "Automobile", "industry": "Automobile Manufacturing", "currency": "INR"},
    "MARUTI": {"yf_symbol": "MARUTI.NS", "name": "Maruti Suzuki India", "exchange": "NSE", "sector": "Automobile", "industry": "Automobile Manufacturing", "currency": "INR"},
    "BAJFINANCE": {"yf_symbol": "BAJFINANCE.NS", "name": "Bajaj Finance Limited", "exchange": "NSE", "sector": "Banking & Finance", "industry": "Non-Banking Financial", "currency": "INR"},
    "SUNPHARMA": {"yf_symbol": "SUNPHARMA.NS", "name": "Sun Pharmaceutical", "exchange": "NSE", "sector": "Healthcare", "industry": "Pharmaceuticals", "currency": "INR"},
    
    # US Stocks
    "AAPL": {"yf_symbol": "AAPL", "name": "Apple Inc.", "exchange": "NASDAQ", "sector": "Technology", "industry": "Consumer Electronics", "currency": "USD"},
    "MSFT": {"yf_symbol": "MSFT", "name": "Microsoft Corporation", "exchange": "NASDAQ", "sector": "Technology", "industry": "Software", "currency": "USD"},
    "NVDA": {"yf_symbol": "NVDA", "name": "NVIDIA Corporation", "exchange": "NASDAQ", "sector": "Technology", "industry": "Semiconductors", "currency": "USD"},
    "TSLA": {"yf_symbol": "TSLA", "name": "Tesla Inc.", "exchange": "NASDAQ", "sector": "Automobile", "industry": "Electric Vehicles", "currency": "USD"},
}

TRACKED_INDICES = {
    "NIFTY50": {"yf_symbol": "^NSEI", "name": "NIFTY 50", "region": "India"},
    "SENSEX": {"yf_symbol": "^BSESN", "name": "SENSEX", "region": "India"},
    "BANKNIFTY": {"yf_symbol": "^NSEBANK", "name": "NIFTY Bank", "region": "India"},
    "NASDAQ": {"yf_symbol": "^IXIC", "name": "NASDAQ", "region": "US"},
    "SPX": {"yf_symbol": "^GSPC", "name": "S&P 500", "region": "US"},
    "DJI": {"yf_symbol": "^DJI", "name": "DOW JONES", "region": "US"},
}


class MarketDataProvider:
    """
    Real Market Data Provider using Yahoo Finance (yfinance).
    Fetches real-time quotes, 30+ day historical OHLCV data, and fundamental ratios.
    """

    @staticmethod
    def get_yf_symbol(ticker: str) -> str:
        clean = ticker.upper()
        if clean in TRACKED_TICKERS:
            return TRACKED_TICKERS[clean]["yf_symbol"]
        if clean in TRACKED_INDICES:
            return TRACKED_INDICES[clean]["yf_symbol"]
        return clean

    @classmethod
    def fetch_stock_quote(cls, ticker: str) -> Optional[Dict[str, Any]]:
        """
        Fetch real-time / delayed quote & fundamentals from Yahoo Finance.
        """
        yf_symbol = cls.get_yf_symbol(ticker)
        meta = TRACKED_TICKERS.get(ticker.upper(), {
            "name": f"{ticker.upper()} Inc.",
            "exchange": "NSE" if ".NS" in yf_symbol else "NASDAQ",
            "sector": "Technology",
            "industry": "General",
            "currency": "INR" if ".NS" in yf_symbol else "USD"
        })

        try:
            yt = yf.Ticker(yf_symbol)
            info = yt.info or {}
            fast_info = getattr(yt, 'fast_info', None)
            
            # Extract price and stats
            price = (
                (fast_info.last_price if fast_info else None) or
                info.get("currentPrice") or
                info.get("regularMarketPrice") or
                info.get("ask") or
                0.0
            )
            
            prev_close = (
                (fast_info.previous_close if fast_info else None) or
                info.get("regularMarketPreviousClose") or
                info.get("previousClose") or
                price
            )

            change = round(price - prev_close, 2) if price and prev_close else 0.0
            change_percent = round((change / prev_close) * 100, 2) if prev_close else 0.0

            return {
                "ticker": ticker.upper(),
                "name": info.get("longName") or meta["name"],
                "exchange": meta["exchange"],
                "sector": info.get("sector") or meta["sector"],
                "industry": info.get("industry") or meta["industry"],
                "currency": info.get("currency") or meta["currency"],
                "current_price": float(price),
                "previous_close": float(prev_close),
                "change": float(change),
                "change_percent": float(change_percent),
                "day_high": float(info.get("dayHigh") or (fast_info.day_high if fast_info else price) or price),
                "day_low": float(info.get("dayLow") or (fast_info.day_low if fast_info else price) or price),
                "week_high_52": float(info.get("fiftyTwoWeekHigh") or (fast_info.year_high if fast_info else price) or price),
                "week_low_52": float(info.get("fiftyTwoWeekLow") or (fast_info.year_low if fast_info else price) or price),
                "volume": float(info.get("volume") or (fast_info.last_volume if fast_info else 0.0) or 0.0),
                "avg_volume": float(info.get("averageVolume") or 0.0),
                "market_cap": float(info.get("marketCap") or (fast_info.market_cap if fast_info else 0.0) or 0.0),
                "pe_ratio": float(info.get("trailingPE") or info.get("forwardPE") or 0.0),
                "eps": float(info.get("trailingEps") or 0.0),
                "dividend": float(info.get("dividendYield") or 0.0) * 100 if info.get("dividendYield") else 0.0,
                "beta": float(info.get("beta") or 1.0),
                "description": info.get("longBusinessSummary") or f"{meta['name']} provides operations and services.",
                "is_live": True,
                "data_source": "Yahoo Finance (yfinance)",
                "last_updated": datetime.utcnow()
            }
        except Exception as e:
            logger.warning(f"Error fetching live quote for {ticker} via yfinance: {e}")
            return None

    @classmethod
    def fetch_historical_data(cls, ticker: str, period: str = "1mo", interval: str = "1d") -> List[Dict[str, Any]]:
        """
        Fetch real historical OHLCV data from Yahoo Finance (defaults to at least 30 days).
        """
        yf_symbol = cls.get_yf_symbol(ticker)
        try:
            yt = yf.Ticker(yf_symbol)
            # Fetch history (1mo covers 30 days)
            df = yt.history(period=period, interval=interval)
            
            if df.empty:
                logger.warning(f"Empty historical dataframe returned for {ticker} ({yf_symbol})")
                return []

            candles = []
            for date_idx, row in df.iterrows():
                date_str = date_idx.strftime("%Y-%m-%d")
                candles.append({
                    "ticker": ticker.upper(),
                    "date": date_str,
                    "open": float(round(row["Open"], 2)),
                    "high": float(round(row["High"], 2)),
                    "low": float(round(row["Low"], 2)),
                    "close": float(round(row["Close"], 2)),
                    "volume": float(row["Volume"]),
                    "is_live": True,
                    "data_source": "Yahoo Finance (yfinance)"
                })
            return candles
        except Exception as e:
            logger.warning(f"Error fetching historical data for {ticker} via yfinance: {e}")
            return []

    @classmethod
    def fetch_market_indices(cls) -> List[Dict[str, Any]]:
        """
        Fetch live quotes for major market indices (NIFTY 50, SENSEX, NASDAQ, S&P 500, etc.).
        """
        results = []
        for ticker, meta in TRACKED_INDICES.items():
            yf_symbol = meta["yf_symbol"]
            try:
                yt = yf.Ticker(yf_symbol)
                info = yt.info or {}
                fast_info = getattr(yt, 'fast_info', None)
                
                price = (
                    (fast_info.last_price if fast_info else None) or
                    info.get("regularMarketPrice") or
                    info.get("currentPrice") or
                    0.0
                )
                prev_close = (
                    (fast_info.previous_close if fast_info else None) or
                    info.get("regularMarketPreviousClose") or
                    price
                )
                
                change = round(price - prev_close, 2) if price and prev_close else 0.0
                change_percent = round((change / prev_close) * 100, 2) if prev_close else 0.0

                results.append({
                    "ticker": ticker,
                    "name": meta["name"],
                    "value": float(price),
                    "change": float(change),
                    "change_percent": float(change_percent),
                    "region": meta["region"],
                    "is_live": True,
                    "data_source": "Yahoo Finance (yfinance)",
                    "last_updated": datetime.utcnow()
                })
            except Exception as e:
                logger.warning(f"Error fetching index {ticker} ({yf_symbol}): {e}")
                
        return results
