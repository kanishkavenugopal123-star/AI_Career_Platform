from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.db.models import User
from app.db.repository import ResumeRepository
from app.api.auth import get_current_user
from app.agents.career_recommendation import career_recommendation_agent
from app.agents.skill_gap import skill_gap_agent
from app.agents.state import AgentState

router = APIRouter(prefix="/advisor", tags=["Career Advisor & Skill Gap"])

@router.get("/roadmap")
async def get_career_roadmap(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume_repo = ResumeRepository(db)
    resume = await resume_repo.get_latest_by_user_id(current_user.id)
    
    state: AgentState = {
        "user_id": current_user.id,
        "target_domain": resume.target_domain if resume else "Full Stack",
        "parsed_skills": resume.parsed_skills if resume else ["Python", "JavaScript"]
    }

    gap_state = await skill_gap_agent.run(state)
    advisor_state = await career_recommendation_agent.run(gap_state)

    return {
        "target_domain": gap_state.get("target_domain"),
        "missing_skills": gap_state.get("missing_skills", []),
        "improvement_suggestions": gap_state.get("improvement_suggestions", []),
        "learning_roadmap": gap_state.get("learning_roadmap", []),
        "interview_questions": advisor_state.get("interview_questions", [])
    }
