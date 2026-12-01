import logging
from datetime import datetime
from sqlalchemy.orm import Session
from app.database.connection import SessionLocal, engine, Base
from app.models.stock import Stock, PriceHistory, MarketIndex, IngestionLog
from app.services.market_data_provider import MarketDataProvider, TRACKED_TICKERS, TRACKED_INDICES

logger = logging.getLogger(__name__)

class DataIngestionService:
    """
    Service responsible for scheduled data ingestion from Yahoo Finance into PostgreSQL/SQLite.
    Ensures that latest quotes, 30+ days of historical candles, and indices are continuously persisted.
    """

    @classmethod
    def init_database(cls):
        """Create tables if they don't already exist."""
        try:
            Base.metadata.create_all(bind=engine)
            logger.info("Database schema verified/created successfully.")
        except Exception as e:
            logger.error(f"Error creating database tables: {e}")

    @classmethod
    def sync_all(cls, db: Session = None) -> dict:
        """
        Run a full synchronization pass:
        1. Fetch and upsert stock fundamentals and latest quotes
        2. Fetch and upsert 30-day historical OHLCV data
        3. Fetch and upsert major market indices
        """
        cls.init_database()
        close_session = False
        if db is None:
            db = SessionLocal()
            close_session = True

        symbols_updated = 0
        error_count = 0
        errors = []

        try:
            logger.info("Starting real-time market data ingestion via yfinance...")
            
            # 1. Sync tracked stocks
            for ticker in TRACKED_TICKERS.keys():
                try:
                    quote_data = MarketDataProvider.fetch_stock_quote(ticker)
                    if not quote_data:
                        continue

                    # Upsert stock record
                    stock = db.query(Stock).filter(Stock.ticker == ticker).first()
                    if not stock:
                        stock = Stock(ticker=ticker)
                        db.add(stock)

                    for key, val in quote_data.items():
                        if hasattr(stock, key):
                            setattr(stock, key, val)

                    db.flush()  # assign stock.id

                    # Ingest 30-day historical data
                    candles = MarketDataProvider.fetch_historical_data(ticker, period="1mo", interval="1d")
                    for c in candles:
                        existing_candle = db.query(PriceHistory).filter(
                            PriceHistory.stock_id == stock.id,
                            PriceHistory.date == c["date"]
                        ).first()

                        if not existing_candle:
                            new_candle = PriceHistory(
                                stock_id=stock.id,
                                ticker=stock.ticker,
                                date=c["date"],
                                open=c["open"],
                                high=c["high"],
                                low=c["low"],
                                close=c["close"],
                                volume=c["volume"],
                                is_live=True,
                                data_source="Yahoo Finance (yfinance)"
                            )
                            db.add(new_candle)
                        else:
                            existing_candle.open = c["open"]
                            existing_candle.high = c["high"]
                            existing_candle.low = c["low"]
                            existing_candle.close = c["close"]
                            existing_candle.volume = c["volume"]
                            existing_candle.is_live = True

                    symbols_updated += 1
                except Exception as ex:
                    error_count += 1
                    err_msg = f"Failed to sync stock {ticker}: {str(ex)}"
                    logger.warning(err_msg)
                    errors.append(err_msg)

            # 2. Sync market indices
            try:
                indices = MarketDataProvider.fetch_market_indices()
                for idx_data in indices:
                    idx_obj = db.query(MarketIndex).filter(MarketIndex.ticker == idx_data["ticker"]).first()
                    if not idx_obj:
                        idx_obj = MarketIndex(ticker=idx_data["ticker"])
                        db.add(idx_obj)

                    for key, val in idx_data.items():
                        if hasattr(idx_obj, key):
                            setattr(idx_obj, key, val)
            except Exception as ex:
                logger.warning(f"Failed to sync indices: {ex}")

            db.commit()

            # Record ingestion log
            status = "SUCCESS" if error_count == 0 else ("PARTIAL" if symbols_updated > 0 else "FAILED")
            log = IngestionLog(
                job_name="yfinance_sync",
                status=status,
                symbols_updated=symbols_updated,
                error_message="; ".join(errors) if errors else None,
                timestamp=datetime.utcnow()
            )
            db.add(log)
            db.commit()

            logger.info(f"Ingestion completed: {symbols_updated} symbols updated with 30-day historical data.")
            return {
                "status": status,
                "symbols_updated": symbols_updated,
                "data_source": "Yahoo Finance (yfinance)",
                "timestamp": datetime.utcnow(),
                "message": f"Successfully ingested latest 30-day data for {symbols_updated} symbols."
            }

        except Exception as e:
            db.rollback()
            logger.error(f"Ingestion job encountered fatal error: {e}")
            return {
                "status": "FAILED",
                "symbols_updated": symbols_updated,
                "data_source": "Yahoo Finance (yfinance)",
                "timestamp": datetime.utcnow(),
                "message": f"Ingestion error: {str(e)}"
            }
        finally:
            if close_session:
                db.close()
