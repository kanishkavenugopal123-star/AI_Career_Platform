from pydantic import BaseModel
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.db.models import User, Application
from app.db.repository import ResumeRepository, ApplicationRepository, JobRepository
from app.api.auth import get_current_user
from app.agents.personalized_application import personalized_application_agent
from app.agents.state import AgentState

router = APIRouter(prefix="/application", tags=["Personalized Application Generator"])

class ApplicationGenerateRequest(BaseModel):
    job_id: str

@router.post("/generate")
async def generate_application_package(
    req: ApplicationGenerateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume_repo = ResumeRepository(db)
    resume = await resume_repo.get_latest_by_user_id(current_user.id)
    if not resume:
        raise HTTPException(status_code=400, detail="Please upload a resume first.")

    job_repo = JobRepository(db)
    job = await job_repo.get_by_id(req.job_id)
    if not job:
        # Fallback query if job is by external_id
        job = await job_repo.get_by_external_id(req.job_id)

    job_data = {
        "title": job.title if job else "Software Engineer",
        "company": job.company if job else "Tech Startup",
        "description": job.description if job else "Building modern SaaS applications."
    }

    state: AgentState = {
        "user_id": current_user.id,
        "raw_text": resume.raw_text,
        "parsed_skills": resume.parsed_skills or [],
        "matched_jobs": [job_data]
    }

    res_state = await personalized_application_agent.run(state)

    # Save Application to Database
    app_repo = ApplicationRepository(db)
    new_app = Application(
        user_id=current_user.id,
        job_id=job.id if job else req.job_id,
        tailored_resume=res_state.get("tailored_resume", ""),
        cover_letter=res_state.get("cover_letter", ""),
        hr_email=res_state.get("hr_email", ""),
        status="Ready"
    )
    saved_app = await app_repo.create(new_app)

    return {
        "id": saved_app.id,
        "job_id": req.job_id,
        "job_title": job_data["title"],
        "company": job_data["company"],
        "tailored_resume": saved_app.tailored_resume,
        "cover_letter": saved_app.cover_letter,
        "hr_email": saved_app.hr_email,
        "status": saved_app.status,
        "created_at": saved_app.created_at
    }
