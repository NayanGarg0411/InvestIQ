from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from app.database.connection import Base
from datetime import datetime, timezone

class Prediction(Base):
    __tablename__ = "predictions"
    id = Column(Integer, primary_key=True, index=True)
    stock_id = Column(Integer, ForeignKey("stocks.id"))
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    predicted_price = Column(Float)
    confidence = Column(Float)
    signal = Column(String) # BUY, SELL, HOLD

class PredictionExplanation(Base):
    __tablename__ = "prediction_explanations"
    id = Column(Integer, primary_key=True, index=True)
    prediction_id = Column(Integer, ForeignKey("predictions.id"))
    feature = Column(String)
    importance = Column(Float)
    shap_value = Column(Float)

class ModelPerformance(Base):
    __tablename__ = "model_performance"
    id = Column(Integer, primary_key=True, index=True)
    model_name = Column(String)
    accuracy = Column(Float)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
