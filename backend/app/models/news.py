from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from app.database.connection import Base

class NewsArticle(Base):
    __tablename__ = "news_articles"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    url = Column(String)
    source = Column(String)
    published_at = Column(DateTime)

class MarketEvent(Base):
    __tablename__ = "market_events"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(String)
    date = Column(DateTime)

class SentimentScore(Base):
    __tablename__ = "sentiment_scores"
    id = Column(Integer, primary_key=True, index=True)
    article_id = Column(Integer, ForeignKey("news_articles.id"))
    score = Column(Float)
