from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.database import engine, Base
from app.models.followup import FollowUp

# Import models so SQLAlchemy knows about them
from app.models.hcp import HCP
from app.models.interaction import Interaction
from app.api.hcp import router as hcp_router
from app.api.interaction import router as interaction_router
from app.api.dashboard import router as dashboard_router
from app.api.followup import router as followup_router




Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI-First CRM API",
    version="1.0.0",
    description="Healthcare Professional CRM Backend"
)
app.include_router(hcp_router)
app.include_router(interaction_router)
app.include_router(dashboard_router)
app.include_router(followup_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "AI-First CRM Backend Running 🚀",
        "status": "success"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }