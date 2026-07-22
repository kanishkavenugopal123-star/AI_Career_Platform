"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Sparkles, AlertTriangle, BookOpen, HelpCircle, CheckCircle, Calendar, Cpu } from "lucide-react";
import { api } from "@/lib/api";

export default function SkillGapPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/advisor/roadmap")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setData({
          target_domain: "Full Stack",
          missing_skills: ["Docker", "Kubernetes", "Redis", "TypeScript"],
          improvement_suggestions: [
            "Add explicit performance metrics for FastAPI REST API endpoints.",
            "Quantify database indexing and query optimization achievements.",
            "Include keywords like Vector Embeddings, LangGraph, and Async Microservices."
          ],
          learning_roadmap: [
            { week: "Week 1", topic: "Master FastAPI & Async Python", action: "Build microservices with Pydantic and async SQLite/Postgres." },
            { week: "Week 2", topic: "Vector DB & AI Agents", action: "Build a RAG agent using LangGraph and ChromaDB." },
            { week: "Week 3", topic: "Full Stack Next.js Integration", action: "Connect Next.js 14 frontend with Tailwind CSS to FastAPI backend." },
            { week: "Week 4", topic: "Docker & CI/CD", action: "Containerize app with Docker Compose and set up GitHub Actions." }
          ],
          interview_questions: [
            {
              category: "Technical Architecture",
              question: "How do you handle rate-limiting and asynchronous background tasks in FastAPI?",
              answer: "S (Situation): In high-traffic microservices. T (Task): Prevent database exhaustion. A (Action): Integrated Redis sliding window rate-limiting middleware and Celery background workers. R (Result): Achieved sub-50ms latency for 10,000+ concurrent requests."
            },
            {
              category: "Agentic AI & Vector DB",
              question: "Explain how LangGraph manages state transitions vs CrewAI.",
              answer: "S (Situation): Building complex agent workflows. T (Task): Ensure deterministic execution. A (Action): Selected LangGraph StateGraph to maintain explicit TypedDict state, parallel fan-out nodes, and thread checkpoints. R (Result): Eliminates non-deterministic looping and ensures fault tolerance."
            }
          ]
        });
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-73px)]">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center text-indigo-400">
          <Cpu className="h-6 w-6 animate-spin mr-2" /> Generating Skill Gap & Roadmap Analysis...
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-73px)]">
      <Sidebar />
      <div className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-rose-400" /> Skill Gap Radar & Learning Roadmap
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Agent 4 & 7 analyze missing technical competencies and structure a 4-week acceleration plan.
          </p>
        </div>

        {/* Missing Skills Warning Card */}
        <div className="glass-card-glowing p-6 rounded-2xl border border-rose-500/30">
          <div className="flex items-center gap-2 text-rose-400 text-sm font-bold mb-3">
            <AlertTriangle className="h-5 w-5" /> Missing Tech Stack Competencies
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {(data.missing_skills || []).map((skill: string, idx: number) => (
              <span key={idx} className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs font-semibold text-rose-300">
                + Learn {skill}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-400">Adding these skills can boost your target domain match percentage by up to 28%.</p>
        </div>

        {/* 4-Week Roadmap Timeline */}
        <div className="glass-card p-6 rounded-2xl border border-gray-800">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-indigo-400" /> Tailored 4-Week Skill Acceleration Plan
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            {(data.learning_roadmap || []).map((item: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl bg-surface/50 border border-gray-800 space-y-2">
                <div className="text-xs font-bold text-indigo-400">{item.week}</div>
                <div className="font-bold text-sm text-white">{item.topic}</div>
                <p className="text-xs text-gray-400 leading-relaxed">{item.action}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Interview Q&A */}
        <div className="glass-card p-6 rounded-2xl border border-gray-800">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-purple-400" /> High-Frequency STAR Interview Prep
          </h3>
          <div className="space-y-4">
            {(data.interview_questions || []).map((q: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl bg-surface/50 border border-gray-800 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                    {q.category}
                  </span>
                  <span className="text-sm font-bold text-white">{q.question}</span>
                </div>
                <p className="text-xs text-gray-300 bg-background/50 p-3 rounded-lg border border-gray-800 leading-relaxed">
                  {q.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
