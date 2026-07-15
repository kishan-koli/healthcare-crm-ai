from pydantic import BaseModel

class InteractionCreate(BaseModel):
    hcp_id: int
    interaction_type: str
    duration: int | None = None
    doctor_feedback: str
    topics: str
    sentiment: str
    outcomes: str
    follow_up: str


class InteractionResponse(BaseModel):
    id: int

    hcp_id: int
    hcpName: str

    date: str
    time: str

    type: str
    duration: int | None = None

    products_discussed: list[str]

    topics: str
    doctorFeedback: str

    sentiment: str
    outcomes: str

    followUpAction: str

    aiSummary: str | None = None

    class Config:
        from_attributes = True