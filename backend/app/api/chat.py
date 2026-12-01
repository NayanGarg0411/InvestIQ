from fastapi import APIRouter
from app.schemas.chat import ChatRequest
from app.services.chat_service import ChatService

router = APIRouter(prefix="/chat")

@router.post("/")
def chat_message(req: ChatRequest):
    return ChatService.process_message(req.message)
