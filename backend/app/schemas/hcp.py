from pydantic import BaseModel
from typing import Optional
from datetime import date


class HCPCreate(BaseModel):
    name: str
    specialization: str
    hospital: str
    city: str
    email: Optional[str] = None
    phone: Optional[str] = None
    last_visit: Optional[date] = None
    next_followup: Optional[date] = None
    status: Optional[str] = "active"

class HCPResponse(HCPCreate):
    id: int

    class Config:
        from_attributes = True