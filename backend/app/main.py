import asyncio
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api import stocks, market, signals, portfolio, news, chat, admin
from app.services.ingestion_service import DataIngestionService

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("investiq")

# Background scheduler loop
async def scheduled_market_ingestion():
    """Periodic background task that syncs market data every 10 minutes."""
    while True:
        try:
            await asyncio.sleep(600)  # 10 minutes
            logger.info("Executing scheduled yfinance market data ingestion...")
            DataIngestionService.sync_all()
        except asyncio.CancelledError:
            break
        except Exception as e:
            logger.warning(f"Background ingestion error: {e}")

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize Database & trigger initial sync in background
    logger.info("Initializing InvestIQ Database schema...")
    DataIngestionService.init_database()
    
    # Run initial sync in background thread so server starts immediately
    asyncio.create_task(asyncio.to_thread(DataIngestionService.sync_all))
    
    # Start periodic scheduler
    scheduler_task = asyncio.create_task(scheduled_market_ingestion())
    
    yield
    
    # Shutdown: Cancel scheduler
    scheduler_task.cancel()
    try:
        await scheduler_task
    except asyncio.CancelledError:
        pass
    logger.info("InvestIQ Backend gracefully stopped.")

app = FastAPI(
    title="InvestIQ API — AI-Powered Market Intelligence",
    description="Backend API with real-time Yahoo Finance data provider, PostgreSQL storage, and ML model inference interfaces.",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS if hasattr(settings, 'CORS_ORIGINS') else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Routers
app.include_router(stocks.router, prefix="/api")
app.include_router(market.router, prefix="/api")
app.include_router(signals.router, prefix="/api", tags=["Signals"])
app.include_router(portfolio.router, prefix="/api", tags=["Portfolio"])
app.include_router(news.router, prefix="/api", tags=["News"])
app.include_router(chat.router, prefix="/api", tags=["Chat / RAG"])
app.include_router(admin.router, prefix="/api", tags=["Admin / ML Monitoring"])

@app.get("/", tags=["Health"])
def health_check():
    return {
        "status": "online",
        "service": "InvestIQ Market Intelligence API",
        "market_data_provider": "Yahoo Finance (yfinance)",
        "database": "PostgreSQL (with SQLite dev fallback)",
        "historical_retention": "30+ days OHLCV",
        "ingestion_scheduler": "Active (10-minute periodic update)"
    }
