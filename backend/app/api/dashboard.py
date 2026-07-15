from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import date

from app.database.session import get_db
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.models.followup import FollowUp


router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/stats")
def dashboard_stats(db: Session = Depends(get_db)):
    total_hcps = db.query(HCP).count()

    today_visits = (
        db.query(Interaction)
        .filter(func.date(Interaction.created_at) == date.today())
        .count()
    )

    ai_insights = (
    db.query(Interaction)
    .filter(Interaction.ai_summary.isnot(None))
    .count()
)

    pending_followups = (
    db.query(FollowUp)
    .filter(FollowUp.status == "Pending")
    .count()
)

    recent_interactions = (
    db.query(Interaction)
    .order_by(Interaction.created_at.desc())
    .limit(5)
    .all()
)

    return {
    "total_hcps": total_hcps,
    "today_visits": today_visits,
    "pending_followups": pending_followups,
    "ai_insights": ai_insights,

    "recent_interactions": [
        {
            "id": item.id,
            "hcpName": item.hcp.name,
            "type": item.interaction_type,
            "date": item.created_at.strftime("%Y-%m-%d"),
            "duration": item.duration,
            "notes": item.topics,
        }
        for item in recent_interactions
    ]
}