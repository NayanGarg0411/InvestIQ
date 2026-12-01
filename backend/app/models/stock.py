from sqlalchemy import Column, Integer, String, Float, ForeignKey, Boolean, DateTime, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database.connection import Base

class Stock(Base):
    __tablename__ = "stocks"
    
    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String(20), unique=True, index=True, nullable=False)
    name = Column(String(200), nullable=False)
    exchange = Column(String(50), default="NSE")
    sector = Column(String(100), default="Technology")
    industry = Column(String(100), default="General")
    currency = Column(String(10), default="INR")
    
    current_price = Column(Float, default=0.0)
    previous_close = Column(Float, default=0.0)
    change = Column(Float, default=0.0)
    change_percent = Column(Float, default=0.0)
    day_high = Column(Float, default=0.0)
    day_low = Column(Float, default=0.0)
    week_high_52 = Column(Float, default=0.0)
    week_low_52 = Column(Float, default=0.0)
    volume = Column(Float, default=0.0)
    avg_volume = Column(Float, default=0.0)
    market_cap = Column(Float, default=0.0)
    
    pe_ratio = Column(Float, default=0.0)
    eps = Column(Float, default=0.0)
    dividend = Column(Float, default=0.0)
    beta = Column(Float, default=1.0)
    description = Column(Text, default="")
    
    is_live = Column(Boolean, default=True)
    data_source = Column(String(100), default="Yahoo Finance (yfinance)")
    last_updated = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    price_history = relationship("PriceHistory", back_populates="stock", cascade="all, delete-orphan")


class PriceHistory(Base):
    __tablename__ = "price_history"
    
    id = Column(Integer, primary_key=True, index=True)
    stock_id = Column(Integer, ForeignKey("stocks.id", ondelete="CASCADE"), nullable=False, index=True)
    ticker = Column(String(20), index=True, nullable=False)
    date = Column(String(30), nullable=False, index=True)
    open = Column(Float, nullable=False)
    high = Column(Float, nullable=False)
    low = Column(Float, nullable=False)
    close = Column(Float, nullable=False)
    volume = Column(Float, default=0.0)
    
    is_live = Column(Boolean, default=True)
    data_source = Column(String(100), default="Yahoo Finance (yfinance)")
    
    stock = relationship("Stock", back_populates="price_history")


class MarketIndex(Base):
    __tablename__ = "market_indices"
    
    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String(30), unique=True, index=True, nullable=False)
    name = Column(String(100), nullable=False)
    value = Column(Float, nullable=False)
    change = Column(Float, default=0.0)
    change_percent = Column(Float, default=0.0)
    region = Column(String(50), default="India")
    
    is_live = Column(Boolean, default=True)
    data_source = Column(String(100), default="Yahoo Finance (yfinance)")
    last_updated = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class IngestionLog(Base):
    __tablename__ = "ingestion_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    job_name = Column(String(100), default="yfinance_sync")
    status = Column(String(50), default="SUCCESS")  # SUCCESS, PARTIAL, FAILED
    symbols_updated = Column(Integer, default=0)
    error_message = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
