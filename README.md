# AI Multi-Agent Career Intelligence Platform 🚀
> **Production-Ready Startup-Grade AI Job Automation System** (Built to Win IIT/NIT Hackathons)

---

## 💡 System Architecture

```
[ User PDF Upload / Search Request ]
                 │
                 ▼
 ┌─────────────────────────────────────────────────────────┐
 │               Agent 8: LangGraph Coordinator            │
 └──────────────────────────┬──────────────────────────────┘
                            │
        ┌───────────────────┴───────────────────┐
        ▼                                       ▼
┌──────────────────────┐               ┌──────────────────────┐
│ Agent 1: Collector   │               │ Agent 3: Resume Intel│
│ (Jooble API Freshers)│               │ (PyPDF + Vector DB)  │
└──────────┬───────────┘               └──────────┬───────────┘
           │                                      │
           ▼                                      ▼
┌──────────────────────┐               ┌──────────────────────┐
│ Agent 2: Classifier  │               │ ChromaDB Vector Index│
│ (Groq LLM 18 Domains)│               │ (Cosine Similarity)  │
└──────────┬───────────┘               └──────────┬───────────┘
           └───────────────────┬──────────────────┘
                               ▼
                   ┌──────────────────────┐
                   │ Agent 5: Match Engine│
                   │ (Multi-Factor Math)  │
                   └──────────┬───────────┘
                              ▼
                   ┌──────────────────────┐
                   │ Agent 4: Skill Gap   │
                   └──────────┬───────────┘
                              ▼
                   ┌──────────────────────┐
                   │ Agent 6: App Generator│
                   └──────────┬───────────┘
                              ▼
                   ┌──────────────────────┐
                   │ Agent 7: Advisor Q&A │
                   └──────────────────────┘
```

---

## 🤖 8 Autonomous Agents Suite

1. **Agent 1: Job Collector Agent** (`app/agents/job_collector.py`)
   - Discovers jobs from Jooble API, normalizes schemas, hashes metadata to deduplicate, and indexes text in ChromaDB.
2. **Agent 2: Job Domain Classifier Agent** (`app/agents/domain_classifier.py`)
   - Classifies jobs into 18+ tech domains (Full Stack, AI/ML, DevOps, Cyber Security, Data Analyst, UI/UX, Testing, Backend, etc.).
3. **Agent 3: Resume Intelligence Agent** (`app/agents/resume_intelligence.py`)
   - Extracts structured entities from PDF resumes using PyPDF & Groq. Computes **ATS Compatibility Score** and **Resume Impact Score**.
4. **Agent 4: Skill Gap Agent** (`app/agents/skill_gap.py`)
   - Analyzes technical skill gaps and structures a 4-week learning roadmap with project recommendations.
5. **Agent 5: Matching Engine Agent** (`app/agents/matching_engine.py`)
   - Calculates deterministic multi-factor match score:
     $$\text{Overall Match} = 35\% \text{Semantic} + 30\% \text{Skill} + 15\% \text{Experience} + 10\% \text{ATS} + 10\% \text{Education}$$
6. **Agent 6: Personalized Application Agent** (`app/agents/personalized_application.py`)
   - Generates customized ATS-tailored resume markdown, cover letter, and personalized cold HR email.
7. **Agent 7: Career Advisor Agent** (`app/agents/career_recommendation.py`)
   - Generates high-frequency technical interview questions and STAR-method responses.
8. **Agent 8: Coordinator Agent** (`app/agents/coordinator.py`)
   - LangGraph `StateGraph` DAG orchestrating state transitions, retries, and parallel execution nodes.

---

## ⚡ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion
- **Backend**: FastAPI (Python 3.11), Pydantic v2, SQLAlchemy (Async ORM)
- **Multi-Agent Engine**: LangGraph (`StateGraph`, `AgentState`)
- **LLM Engine**: Groq API (`llama-3.3-70b-versatile`)
- **Vector DB**: ChromaDB (`sentence-transformers/all-MiniLM-L6-v2`)
- **Database**: PostgreSQL / Async SQLite Fallback
- **Deployment**: Docker & Docker Compose

---

## 🚀 Quick Start Guide

### Option 1: Local Python & Node Setup

#### 1. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/Mac:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
*API Swagger Docs available at:* `http://localhost:8000/docs`

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Open application at:* `http://localhost:3000`

---

### Option 2: Docker Compose One-Click Launch

```bash
docker-compose up --build
```

---

## 📊 REST API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | User Registration & JWT Token generation |
| `POST` | `/api/v1/auth/login` | User Authentication |
| `POST` | `/api/v1/resume/upload` | PDF Upload & PyPDF ATS Extraction |
| `GET` | `/api/v1/jobs` | Real-time Job Catalogue filtered by domain |
| `POST` | `/api/v1/matches/run` | Triggers 8-Agent LangGraph Execution Pipeline |
| `POST` | `/api/v1/application/generate` | Generates 1-Click Resume, Cover Letter, HR Email |
| `GET` | `/api/v1/advisor/roadmap` | Fetches 4-Week Roadmap & Interview Prep |
| `GET` | `/api/v1/dashboard/metrics` | System Analytics & Active Telemetry |

---

## 🏆 Hackathon Presentation Checklist

- [x] **LangGraph Orchestration**: Cyclic state transitions with `AgentState` TypedDict.
- [x] **Zero Overhead Setup**: Automatic fallback job dataset & heuristic vector embeddings so demo runs 100% offline or online.
- [x] **Startup Dark UI**: Glassmorphic styling, ATS score meters, real-time match matrix.
- [x] **Clean Architecture**: Repository Pattern (`repository.py`), Dependency Injection, Modular Agent Architecture.
