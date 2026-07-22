from typing import Dict, Any, List, Optional
from typing_extensions import TypedDict

class AgentState(TypedDict, total=False):
    """Unified LangGraph Agent State passed across all multi-agent nodes."""
    user_id: str
    resume_id: str
    raw_text: str
    target_domain: str
    
    # Parsed Resume Data
    parsed_skills: List[str]
    parsed_experience: List[Dict[str, Any]]
    parsed_education: List[Dict[str, Any]]
    parsed_projects: List[Dict[str, Any]]
    ats_score: float
    resume_score: float
    
    # Jobs Data
    job_list: List[Dict[str, Any]]
    classified_jobs: List[Dict[str, Any]]
    
    # Matching Data
    target_job_id: Optional[str]
    matched_jobs: List[Dict[str, Any]]
    
    # Skill Gap & Improvement
    missing_skills: List[str]
    improvement_suggestions: List[str]
    learning_roadmap: List[Dict[str, Any]]
    
    # Personalized Application Package
    tailored_resume: str
    cover_letter: str
    hr_email: str
    
    # Interview Prep
    interview_questions: List[Dict[str, Any]]
    
    # Graph Control & Error Logs
    error: Optional[str]
    current_step: str
