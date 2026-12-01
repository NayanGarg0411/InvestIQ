from pydantic import BaseModel
from typing import List, Optional

class ChatRequest(BaseModel):
    message: str
    session_id: Optional[int] = None

class ChatSourceResponse(BaseModel):
    title: str
    url: Optional[str] = None
    snippet: str

class ChatResponse(BaseModel):
    session_id: int
    response: str
    sources: List[ChatSourceResponse] = []
