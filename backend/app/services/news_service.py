from app.schemas.news import NewsArticleResponse, MarketEventResponse
from datetime import datetime, timezone

class NewsService:
    @staticmethod
    def get_all():
        return [
            NewsArticleResponse(id=1, title="Market rally continues", url="http://example.com", source="News", published_at=datetime.now(timezone.utc), sentiment_score=0.8)
        ]
        
    @staticmethod
    def get_by_ticker(ticker: str):
        return [
            NewsArticleResponse(id=2, title=f"{ticker} announces new product", url="http://example.com", source="TechNews", published_at=datetime.now(timezone.utc), sentiment_score=0.9)
        ]
        
    @staticmethod
    def get_by_sentiment(sentiment: str):
        return []
        
    @staticmethod
    def get_events():
        return [
            MarketEventResponse(id=1, title="Fed Meeting", description="Interest rate decision", date=datetime.now(timezone.utc))
        ]
