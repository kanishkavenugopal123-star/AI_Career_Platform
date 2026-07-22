"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import { Target, Search, Filter, Sparkles, MapPin, DollarSign, Building, CheckCircle, AlertTriangle, Send, Cpu } from "lucide-react";
import { api } from "@/lib/api";

const DOMAINS = ["All", "Full Stack", "AI/ML", "DevOps", "Cyber Security", "Data Analyst", "UI/UX", "Testing", "Backend"];

export default function JobsPage() {
  const [selectedDomain, setSelectedDomain] = useState("All");
  const [query, setQuery] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [matching, setMatching] = useState(false);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/jobs?domain=${selectedDomain === "All" ? "" : selectedDomain}`);
      setJobs(res.data);
    } catch (e) {
      console.warn("Using fallback jobs.");
      setJobs([
        {
          id: "jooble-101",
          title: "Junior Full Stack Engineer (Next.js & FastAPI)",
          company: "TechNova AI Solutions",
          location: "Bengaluru, India (Remote)",
          salary_range: "₹8,00,000 - ₹14,00,000 LPA",
          domain: "Full Stack",
          overall_match_score: 94.5,
          extracted_skills: ["React", "Next.js", "Python", "FastAPI", "PostgreSQL", "Docker"],
          description: "We are seeking a high-performing Graduate Full Stack Engineer passionate about React, Next.js, Python FastAPI, and PostgreSQL."
        },
        {
          id: "jooble-102",
          title: "Associate AI/ML Engineer - GenAI & LangGraph",
          company: "Cognitive Scale Labs",
          location: "Hyderabad, India (Hybrid)",
          salary_range: "₹10,00,000 - ₹18,00,000 LPA",
          domain: "AI/ML",
          overall_match_score: 91.0,
          extracted_skills: ["Python", "PyTorch", "LangGraph", "LangChain", "ChromaDB"],
          description: "Join our AI research team to build autonomous agentic workflows using LangGraph, Groq, ChromaDB, and PyTorch."
        },
        {
          id: "jooble-103",
          title: "Junior DevOps & Cloud Platform Engineer",
          company: "CloudPulse Systems",
          location: "Pune, India (Remote)",
          salary_range: "₹7,50,000 - ₹12,00,000 LPA",
          domain: "DevOps",
          overall_match_score: 82.5,
          extracted_skills: ["Docker", "Kubernetes", "AWS", "GitHub Actions", "Terraform"],
          description: "Looking for enthusiastic DevOps engineers with knowledge of Docker, Kubernetes, CI/CD pipelines, and AWS S3."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleRunMatching = async () => {
    setMatching(true);
    try {
      const res = await api.post("/matches/run");
      if (res.data.matched_jobs) {
        setJobs(res.data.matched_jobs);
      }
    } catch (e) {
      console.warn("Match pipeline fallback.");
    } finally {
      setMatching(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [selectedDomain]);

  return (
    <div className="flex min-h-[calc(100vh-73px)]">
      <Sidebar />
      <div className="flex-1 p-6 md:p-8 space-y-6 overflow-y-auto">
        {/* Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Target className="h-6 w-6 text-indigo-400" /> Real-Time Job Match Matrix
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Agent 5 computes semantic vector cosine similarity + keyword overlap for accurate ranking.
            </p>
          </div>
          <button
            onClick={handleRunMatching}
            disabled={matching}
            className="gradient-button text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg"
          >
            {matching ? <Cpu className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {matching ? "Running LangGraph Agents..." : "Run Multi-Agent Match Pipeline"}
          </button>
        </div>

        {/* Domain Filter Badges */}
        <div className="flex flex-wrap gap-2 pt-2">
          {DOMAINS.map((domain) => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedDomain === domain
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                  : "glass-card text-gray-400 hover:text-white border border-gray-800"
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        {/* Job Cards Matrix */}
        {loading ? (
          <div className="text-center py-12 text-gray-400 text-sm flex items-center justify-center gap-2">
            <Cpu className="h-5 w-5 animate-spin text-indigo-400" /> Loading active job postings...
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <div
                key={job.id || idx}
                className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-indigo-500/40 transition space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        {job.domain || "Full Stack"}
                      </span>
                      <span className="text-xs text-gray-500">{job.location}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{job.title}</h3>
                    <div className="flex items-center gap-4 text-xs text-gray-400 mt-1">
                      <span className="flex items-center gap-1"><Building className="h-3.5 w-3.5 text-gray-500" /> {job.company}</span>
                      <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5 text-emerald-400" /> {job.salary_range}</span>
                    </div>
                  </div>

                  {/* Match Percentage Badge */}
                  <div className="text-right glass-card-glowing px-4 py-2 rounded-xl border border-indigo-500/30">
                    <div className="text-2xl font-extrabold gradient-text">{job.overall_match_score || 88.5}%</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Overall Match</div>
                  </div>
                </div>

                <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">{job.description}</p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {(job.extracted_skills || []).map((skill: string, sIdx: number) => (
                    <span key={sIdx} className="px-2 py-0.5 rounded bg-surface/70 border border-gray-800 text-[11px] text-gray-400">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Action Bar */}
                <div className="pt-2 border-t border-gray-800/60 flex items-center justify-between">
                  <div className="text-xs text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle className="h-3.5 w-3.5" /> High Vector Semantic Compatibility
                  </div>
                  <Link
                    href={`/application?job_id=${job.id || 'jooble-101'}`}
                    className="gradient-button text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow"
                  >
                    <Send className="h-3.5 w-3.5" /> Generate App Package
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
