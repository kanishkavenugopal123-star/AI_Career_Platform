from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.db.repository import JobRepository
from app.services.jooble_service import jooble_service

router = APIRouter(prefix="/jobs", tags=["Jobs API"])

@router.get("/")
async def list_jobs(
    domain: Optional[str] = Query(None),
    query: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    job_repo = JobRepository(db)
    
    # 1. First populate database with fresh jobs if empty
    existing_jobs = await job_repo.get_all(limit=50, domain=domain)
    if not existing_jobs:
        fetched = await jooble_service.fetch_fresher_jobs(keywords=f"{domain or 'Software Engineer'} fresher")
        for item in fetched:
            new_job = await job_repo.get_by_external_id(item["id"])
            if not new_job:
                from app.db.models import Job
                job_obj = Job(
                    external_id=item["id"],
                    title=item["title"],
                    company=item["company"],
                    location=item["location"],
                    salary_range=item["salary_range"],
                    job_type=item["job_type"],
                    domain=item.get("domain", "Full Stack"),
                    description=item["description"],
                    extracted_skills=item.get("extracted_skills", []),
                    experience_level=item.get("experience_level", "Fresher")
                )
                await job_repo.create(job_obj)
        existing_jobs = await job_repo.get_all(limit=50, domain=domain)

    return existing_jobs
