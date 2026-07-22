import logging
from typing import Dict, Any, List
from app.agents.state import AgentState
from app.services.groq_service import groq_service

logger = logging.getLogger("SkillGapAgent")

COMMON_TARGET_SKILLS = {
    "Full Stack": ["TypeScript", "Next.js", "FastAPI", "PostgreSQL", "Docker", "Redis", "Tailwind CSS"],
    "AI/ML": ["LangGraph", "ChromaDB", "PyTorch", "RAG", "Groq API", "Vector Embeddings", "Python"],
    "DevOps": ["Docker", "Kubernetes", "AWS", "GitHub Actions", "Terraform", "Linux"],
    "Cyber Security": ["OWASP", "Penetration Testing", "JWT Security", "Wireshark", "Linux"],
    "Data Analyst": ["SQL", "Pandas", "PowerBI", "Tableau", "Excel", "Data Visualization"],
    "UI/UX": ["Figma", "Design Systems", "Prototyping", "User Research", "Wireframing"],
    "Testing": ["Selenium", "PyTest", "Cypress", "Postman", "API Testing"]
}

class SkillGapAgent:
    """Agent 4: Analyzes skill gap between candidate resume and targeted job domain."""

    async def run(self, state: AgentState) -> AgentState:
        logger.info("Running Skill Gap & Resume Improvement Agent...")
        candidate_skills = [s.lower() for s in state.get("parsed_skills", [])]
        target_domain = state.get("target_domain", "Full Stack")
        required = COMMON_TARGET_SKILLS.get(target_domain, COMMON_TARGET_SKILLS["Full Stack"])

        missing = [skill for skill in required if skill.lower() not in candidate_skills]
        
        # 1. Ask LLM for qualitative improvement suggestions & learning roadmap
        prompt = f"""
        Candidate Target Domain: {target_domain}
        Candidate Current Skills: {', '.join(state.get('parsed_skills', []))}
        Missing Critical Tech Stack: {', '.join(missing)}

        Provide JSON output with:
        1. "suggestions": 4 actionable ATS resume improvement bullet points.
        2. "roadmap": 4-week learning roadmap with step name, duration, and recommended project.
        """

        llm_output = await groq_service.generate_json(prompt, system_prompt="You are a Principal Technical Recruiter & Career Architect.")

        suggestions = llm_output.get("suggestions", [
            f"Add explicit metrics and bullet points highlighting your experience with {missing[0] if missing else 'FastAPI'}." ,
            "Quantify your project outcomes (e.g. 'Improved API response latency by 35%').",
            "Include keywords like CI/CD, Containerization, and Vector Databases in your skills section.",
            "Format your technical skills into clear categories: Languages, Frameworks, Cloud & Databases."
        ])

        roadmap = llm_output.get("roadmap", [
            {"week": "Week 1", "topic": f"Master {missing[0] if missing else 'FastAPI & Async Python'}", "action": "Build REST microservices with Pydantic and async SQLite/Postgres."},
            {"week": "Week 2", "topic": "Vector DB & AI Agents", "action": "Build a RAG agent using LangGraph and ChromaDB."},
            {"week": "Week 3", "topic": "Full Stack Integration", "action": "Connect Next.js frontend with Tailwind CSS to FastAPI backend."},
            {"week": "Week 4", "topic": "Docker Deployment & CI/CD", "action": "Containerize app with Docker Compose and set up GitHub Actions pipeline."}
        ])

        state["missing_skills"] = missing
        state["improvement_suggestions"] = suggestions
        state["learning_roadmap"] = roadmap
        state["current_step"] = "skill_gap_analysis_complete"

        return state

skill_gap_agent = SkillGapAgent()
