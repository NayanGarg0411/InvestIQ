from fastapi import APIRouter
from app.services.prediction_service import PredictionService

router = APIRouter(prefix="/signals")

@router.get("/")
def get_signals():
    return PredictionService.get_signals()
