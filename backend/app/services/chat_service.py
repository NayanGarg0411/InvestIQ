from app.schemas.chat import ChatResponse, ChatSourceResponse

class ChatService:
    @staticmethod
    def process_message(message: str, history: list = None) -> ChatResponse:
        # TODO: RAG integration
        return ChatResponse(
            session_id=1,
            response="This is a mock response from the InvestIQ AI assistant.",
            sources=[ChatSourceResponse(title="Mock Source", snippet="Mock snippet from a document")]
        )
