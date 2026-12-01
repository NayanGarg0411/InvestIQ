from fastapi import APIRouter
from app.services.news_service import NewsService

router = APIRouter()

@router.get("/news")
def get_news():
    return NewsService.get_all()

@router.get("/events")
def get_events():
    return NewsService.get_events()
