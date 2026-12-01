from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./investiq.db"
    REDIS_URL: str = "redis://localhost:6379/0"
    
    ALPHA_VANTAGE_API_KEY: str = ""
    FINNHUB_API_KEY: str = ""
    POLYGON_API_KEY: str = ""
    OPENAI_API_KEY: str = ""
    TWELVE_DATA_API_KEY: str = ""
    
    MODEL_DIR: str = "./ml/models"
    DEBUG_MODE: bool = True
    
    CORS_ORIGINS: List[str] = ["*"]
    
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding='utf-8', extra='ignore')

settings = Settings()
