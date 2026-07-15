from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.followup import FollowUp
from app.models.hcp import HCP

router = APIRouter(prefix="/followups", tags=["Followups"])


@router.get("/")
def get_followups(db: Session = Depends(get_db)):
    followups = (
        db.query(FollowUp)
        .order_by(FollowUp.created_at.desc())
        .all()
    )

    data = []

    for item in followups:
        hcp = db.query(HCP).filter(HCP.id == item.hcp_id).first()

        data.append({
            "id": item.id,
            "hcpName": hcp.name if hcp else "Unknown",
            "action": item.action,
            "status": item.status,
            "createdAt": item.created_at
        })

    return data

@router.patch("/{followup_id}")
def complete_followup(followup_id: int, db: Session = Depends(get_db)):
    followup = (
        db.query(FollowUp)
        .filter(FollowUp.id == followup_id)
        .first()
    )

    if not followup:
        return {"message": "Follow-up not found"}

    followup.status = "Completed"

    db.commit()

    return {
        "message": "Follow-up completed successfully"
    }
