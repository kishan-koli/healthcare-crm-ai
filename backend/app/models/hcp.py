from app.database.database import Base
from sqlalchemy import Column, Integer, String, Date
from sqlalchemy.orm import relationship

class HCP(Base):
    __tablename__ = "hcps"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    specialization = Column(String)
    hospital = Column(String)
    city = Column(String)
    email = Column(String, unique=True, nullable=True)
    phone = Column(String, nullable=True)

    last_visit = Column(Date, nullable=True)
    next_followup = Column(Date, nullable=True)
    status = Column(String, default="active")
    interactions = relationship("Interaction", back_populates="hcp")