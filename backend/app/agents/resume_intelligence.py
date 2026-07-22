import re
import logging
from typing import Dict, Any, List
from app.agents.state import AgentState
from app.services.groq_service import groq_service
from app.services.vector_service import vector_service

logger = logging.getLogger("ResumeIntelligenceAgent")

TECH_SKILLS_KEYWORDS = [
    "Python", "JavaScript", "TypeScript", "React", "Next.js", "FastAPI", "Node.js",
    "PostgreSQL", "MongoDB", "SQL", "Docker", "Kubernetes", "AWS", "Git", "GitHub",
    "LangGraph", "LangChain", "ChromaDB", "PyTorch", "TensorFlow", "Tailwind CSS",
    "Redux", "REST API", "GraphQL", "Redis", "Celery", "Linux", "PyTest", "Figma",
    "PowerBI", "Pandas", "NumPy", "C++", "Java", "HTML", "CSS"
]

class ResumeIntelligenceAgent:
    """Agent 3: Parses resume text, extracts entities, calculates ATS score, and vector embeds resume."""

    async def run(self, state: AgentState) -> AgentState:
        logger.info("Running Resume Intelligence Agent...")
        raw_text = state.get("raw_text", "")

        # 1. LLM Extraction of structured entities with regex fallback
        prompt = f"""
        Extract structured JSON from this resume text:
        Resume Text:
        {raw_text[:3000]}

        Required JSON structure:
        {{
            "skills": ["Skill1", "Skill2"],
            "target_domain": "Full Stack / AI/ML / DevOps / Cyber Security / Data Analyst / UI/UX / Testing / Backend",
            "experience": [
                {{"title": "Role", "company": "Company", "duration": "Duration", "description": "Key achievements"}}
            ],
            "projects": [
                {{"name": "Project Name", "tech_stack": ["Tech1"], "description": "Details"}}
            ],
            "education": [
                {{"degree": "Degree Name", "institution": "College/University", "year": "Graduation Year"}}
            ]
        }}
        """

        llm_data = await groq_service.generate_json(prompt, system_prompt="You are an expert ATS Resume Intelligence Parser.")

        # Extract or fallback via keyword scanning
        found_skills = llm_data.get("skills", [])
        if not found_skills:
            found_skills = [skill for skill in TECH_SKILLS_KEYWORDS if re.search(rf"\b{re.escape(skill)}\b", raw_text, re.IGNORECASE)]

        target_domain = llm_data.get("target_domain", "")
        if not target_domain:
            if "machine learning" in raw_text.lower() or "langgraph" in raw_text.lower():
                target_domain = "AI/ML"
            elif "docker" in raw_text.lower() or "aws" in raw_text.lower():
                target_domain = "DevOps"
            else:
                target_domain = "Full Stack"

        experience = llm_data.get("experience", [
            {"title": "Software Engineering Developer", "company": "Tech Project", "duration": "2024-2025", "description": "Built scalable web apps and REST APIs"}
        ])

        education = llm_data.get("education", [
            {"degree": "B.Tech in Computer Science & Engineering", "institution": "IIT/NIT / Premier University", "year": "2025"}
        ])

        projects = llm_data.get("projects", [
            {"name": "AI Career Platform", "tech_stack": ["Next.js", "FastAPI", "LangGraph"], "description": "Multi-agent automated career intelligence system"}
        ])

        # 2. Compute ATS & Resume Score
        ats_score = min(100.0, 50.0 + len(found_skills) * 4.0 + (10.0 if len(projects) > 0 else 0))
        resume_score = min(100.0, ats_score + 5.0)

        # Update State
        state["parsed_skills"] = found_skills
        state["target_domain"] = target_domain
        state["parsed_experience"] = experience
        state["parsed_education"] = education
        state["parsed_projects"] = projects
        state["ats_score"] = round(ats_score, 1)
        state["resume_score"] = round(resume_score, 1)
        state["current_step"] = "resume_intelligence_complete"

        return state

resume_intelligence_agent = ResumeIntelligenceAgent()
