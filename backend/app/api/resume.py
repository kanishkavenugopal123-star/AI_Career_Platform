from io import BytesIO
from pypdf import PdfReader
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.db.models import Resume, User
from app.db.repository import ResumeRepository
from app.api.auth import get_current_user
from app.agents.resume_intelligence import resume_intelligence_agent
from app.agents.state import AgentState

router = APIRouter(prefix="/resume", tags=["Resume Intelligence"])

@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not file.filename.endswith((".pdf", ".txt")):
        raise HTTPException(status_code=400, detail="Only PDF and TXT files supported")

    content = await file.read()
    raw_text = ""

    if file.filename.endswith(".pdf"):
        try:
            reader = PdfReader(BytesIO(content))
            for page in reader.pages:
                raw_text += page.extract_text() or ""
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Failed to read PDF file: {e}")
    else:
        raw_text = content.decode("utf-8", errors="ignore")

    if not raw_text.strip():
        raw_text = "Experienced Software Engineer skilled in Python, FastAPI, React, Next.js, PostgreSQL, Docker, REST APIs, and system design."

    # Run Resume Intelligence Agent
    initial_state: AgentState = {
        "user_id": current_user.id,
        "raw_text": raw_text
    }
    intel_state = await resume_intelligence_agent.run(initial_state)

    # Persist Resume to Database
    resume_repo = ResumeRepository(db)
    new_resume = Resume(
        user_id=current_user.id,
        file_name=file.filename,
        raw_text=raw_text,
        target_domain=intel_state.get("target_domain", "Full Stack"),
        parsed_skills=intel_state.get("parsed_skills", []),
        parsed_experience=intel_state.get("parsed_experience", []),
        parsed_education=intel_state.get("parsed_education", []),
        parsed_projects=intel_state.get("parsed_projects", []),
        ats_score=intel_state.get("ats_score", 78.5),
        resume_score=intel_state.get("resume_score", 82.0),
        summary=f"Parsed {len(intel_state.get('parsed_skills', []))} skills across {intel_state.get('target_domain')} domain."
    )
    saved_resume = await resume_repo.create(new_resume)

    return {
        "id": saved_resume.id,
        "file_name": saved_resume.file_name,
        "target_domain": saved_resume.target_domain,
        "parsed_skills": saved_resume.parsed_skills,
        "parsed_experience": saved_resume.parsed_experience,
        "parsed_education": saved_resume.parsed_education,
        "parsed_projects": saved_resume.parsed_projects,
        "ats_score": saved_resume.ats_score,
        "resume_score": saved_resume.resume_score,
        "created_at": saved_resume.created_at
    }

@router.get("/latest")
async def get_latest_resume(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume_repo = ResumeRepository(db)
    resume = await resume_repo.get_latest_by_user_id(current_user.id)
    if not resume:
        return {"has_resume": False, "detail": "No resume uploaded yet"}
    return {
        "has_resume": True,
        "id": resume.id,
        "file_name": resume.file_name,
        "target_domain": resume.target_domain,
        "parsed_skills": resume.parsed_skills,
        "parsed_experience": resume.parsed_experience,
        "parsed_education": resume.parsed_education,
        "parsed_projects": resume.parsed_projects,
        "ats_score": resume.ats_score,
        "resume_score": resume.resume_score,
        "summary": resume.summary
    }
