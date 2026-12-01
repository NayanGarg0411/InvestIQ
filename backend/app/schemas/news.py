from pydantic import BaseModel
from datetime import datetime

class NewsArticleResponse(BaseModel):
    id: int
    title: str
    url: str
    source: str
    published_at: datetime
    sentiment_score: float

class MarketEventResponse(BaseModel):
    id: int
    title: str
    description: str
    date: datetime
