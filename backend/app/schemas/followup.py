from pydantic import BaseModel
from datetime import datetime

class FollowUpCreate(BaseModel):
    hcp_id: int
    action: str
    created_at: datetime
    due_date: datetime

class FollowUpResponse(FollowUpCreate):
    id: int
    status: str

    class Config:
        from_attributes = True