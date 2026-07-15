# from fastapi import APIRouter, Depends
from fastapi import APIRouter, Depends, HTTPException
import traceback
from sqlalchemy.orm import Session

# from app.ai.groq_client import generate_summary
from app.ai.langgraph_agent import generate_ai_summary
from app.models.hcp import HCP
from app.models.followup import FollowUp

from app.database.session import get_db
from app.models.interaction import Interaction
from app.schemas.interaction import InteractionCreate, InteractionResponse

router = APIRouter(
    prefix="/interactions",
    tags=["Interactions"]
)

@router.post("/", response_model=InteractionResponse)
def create_interaction(data: InteractionCreate, db: Session = Depends(get_db)):
    try:
        text = f"""
Topics: {data.topics}
Sentiment: {data.sentiment}
Outcomes: {data.outcomes}
Follow Up: {data.follow_up}
"""

        # Temporary test
        summary = generate_ai_summary(text)
        # summary = "Test AI Summary"

        interaction = Interaction(
            hcp_id=data.hcp_id,
            interaction_type=data.interaction_type,
            topics=data.topics,
            sentiment=data.sentiment,
            outcomes=data.outcomes,
            follow_up=data.follow_up,
            doctor_feedback=data.doctor_feedback,
            duration=data.duration,
            ai_summary=summary,
        )

        db.add(interaction)
        db.commit()
        db.refresh(interaction)

        followup = FollowUp(
        hcp_id=interaction.hcp_id,
        action=interaction.follow_up,
        status="Pending"
        )

        db.add(followup)
        db.commit()
        db.refresh(followup)

        hcp = db.query(HCP).filter(HCP.id == interaction.hcp_id).first()

        return InteractionResponse(
            id=interaction.id,
            hcp_id=interaction.hcp_id,
            hcpName=hcp.name if hcp else "Unknown",
            date=interaction.created_at.strftime("%Y-%m-%d"),
            time=interaction.created_at.strftime("%I:%M %p"),
            type=interaction.interaction_type,
            duration=interaction.duration,
            products_discussed=interaction.products_discussed or [],
            topics=interaction.topics,
            doctorFeedback=interaction.doctor_feedback,
            sentiment=interaction.sentiment,
            outcomes=interaction.outcomes,
            followUpAction=interaction.follow_up,
            aiSummary=interaction.ai_summary,
        )

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))