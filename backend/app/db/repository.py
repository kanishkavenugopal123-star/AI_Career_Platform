from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.db.models import User, Resume, Job, MatchResult, Application

class UserRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_email(self, email: str) -> Optional[User]:
        result = await self.db.execute(select(User).where(User.email == email))
        return result.scalars().first()

    async def create(self, user: User) -> User:
        self.db.add(user)
        await self.db.commit()
        await self.db.refresh(user)
        return user

class ResumeRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, resume: Resume) -> Resume:
        self.db.add(resume)
        await self.db.commit()
        await self.db.refresh(resume)
        return resume

    async def get_by_user_id(self, user_id: str) -> List[Resume]:
        result = await self.db.execute(
            select(Resume).where(Resume.user_id == user_id).order_by(Resume.created_at.desc())
        )
        return list(result.scalars().all())

    async def get_latest_by_user_id(self, user_id: str) -> Optional[Resume]:
        result = await self.db.execute(
            select(Resume).where(Resume.user_id == user_id).order_by(Resume.created_at.desc()).limit(1)
        )
        return result.scalars().first()

class JobRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, job: Job) -> Job:
        self.db.add(job)
        await self.db.commit()
        await self.db.refresh(job)
        return job

    async def get_all(self, limit: int = 50, domain: Optional[str] = None) -> List[Job]:
        query = select(Job)
        if domain and domain != "All":
            query = query.where(Job.domain == domain)
        query = query.order_by(Job.created_at.desc()).limit(limit)
        result = await self.db.execute(query)
        return list(result.scalars().all())

    async def get_by_external_id(self, external_id: str) -> Optional[Job]:
        result = await self.db.execute(select(Job).where(Job.external_id == external_id))
        return result.scalars().first()

    async def get_by_id(self, job_id: str) -> Optional[Job]:
        result = await self.db.execute(select(Job).where(Job.id == job_id))
        return result.scalars().first()

class MatchRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def save_match(self, match: MatchResult) -> MatchResult:
        self.db.add(match)
        await self.db.commit()
        await self.db.refresh(match)
        return match

    async def get_user_matches(self, user_id: str, limit: int = 20) -> List[MatchResult]:
        result = await self.db.execute(
            select(MatchResult)
            .where(MatchResult.user_id == user_id)
            .order_by(MatchResult.overall_match_score.desc())
            .limit(limit)
        )
        return list(result.scalars().all())

class ApplicationRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, app: Application) -> Application:
        self.db.add(app)
        await self.db.commit()
        await self.db.refresh(app)
        return app

    async def get_by_user_id(self, user_id: str) -> List[Application]:
        result = await self.db.execute(
            select(Application).where(Application.user_id == user_id).order_by(Application.created_at.desc())
        )
        return list(result.scalars().all())
