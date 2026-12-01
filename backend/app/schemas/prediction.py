from pydantic import BaseModel
from typing import List

class PredictionResponse(BaseModel):
    ticker: str
    predicted_price: float
    confidence: float
    signal: str

class SHAPExplanation(BaseModel):
    feature: str
    shap_value: float
    importance: float

class SHAPExplanationResponse(BaseModel):
    ticker: str
    explanations: List[SHAPExplanation]

class RiskAnalysisResponse(BaseModel):
    ticker: str
    volatility: float
    var_95: float
    crash_probability: float

class AISignalResponse(BaseModel):
    ticker: str
    signal: str
    confidence: float
    reason: str
