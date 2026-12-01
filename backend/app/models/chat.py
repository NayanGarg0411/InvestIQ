from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from app.database.connection import Base
from datetime import datetime, timezone

class ChatSession(Base):
    __tablename__ = "chat_sessions"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class ChatMessage(Base):
    __tablename__ = "chat_messages"
    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("chat_sessions.id"))
    role = Column(String) # user, assistant
    content = Column(String)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
