from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database.database import Base

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    ai_summary = Column(Text, nullable=True)
    hcp_id = Column(Integer, ForeignKey("hcps.id"))
    interaction_type = Column(String)
    duration = Column(Integer)
    topics = Column(Text)
    sentiment = Column(String)
    outcomes = Column(Text)
    follow_up = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    hcp = relationship("HCP", back_populates="interactions")
    doctor_feedback = Column(Text)
    products_discussed = Column(JSON)
    interaction_date = Column(String)
    interaction_time = Column(String)