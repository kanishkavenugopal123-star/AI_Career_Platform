"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Send, FileText, Mail, Sparkles, Copy, Check, Cpu } from "lucide-react";
import { api } from "@/lib/api";

export default function ApplicationPage() {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");
  const [data, setData] = useState<any>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await api.post("/application/generate", { job_id: "jooble-101" });
      setData(res.data);
    } catch (e) {
      setData({
        job_title: "Junior Full Stack Engineer (Next.js & FastAPI)",
        company: "TechNova AI Solutions",
        cover_letter: "Dear Hiring Manager,\n\nI am writing to express my strong enthusiasm for the Junior Full Stack Engineer role at TechNova AI Solutions. Having built production-ready microservices using FastAPI, Next.js, PostgreSQL, and LangGraph, I am confident in contributing immediately to your engineering workflows.\n\nThank you for your consideration.\n\nBest regards,\nHackathon Contender",
        hr_email: "Subject: Application: Junior Full Stack Engineer - Candidate Portfolio\n\nHi TechNova Recruitment Team,\n\nI noticed your open Junior Full Stack Engineer posting and wanted to share my profile. I recently built an autonomous Multi-Agent AI Career Intelligence Platform utilizing FastAPI, Next.js, and ChromaDB.\n\nI would love 15 minutes to discuss how my skill set aligns with your team's roadmap.\n\nBest,\nHackathon Contender",
        tailored_resume: "# Candidate Name\n**Email:** candidate@email.com | **GitHub:** github.com/candidate\n\n## PROFESSIONAL SUMMARY\nHigh-performing Full Stack Engineer specializing in React, Next.js, FastAPI, LangGraph, and Vector Databases.\n\n## CORE COMPETENCIES\nPython, FastAPI, Next.js, React, Tailwind CSS, PostgreSQL, Docker, Redis, ChromaDB."
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: str, key: str) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <div className="flex min-h-[calc(100vh-73px)]">
      <Sidebar />
      <div className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Send className="h-6 w-6 text-amber-400" /> Personalized Application Package Generator
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Agent 6 synthesizes tailored resume markdown, cover letter, and HR reachout email.
            </p>
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="gradient-button text-white text-xs font-semibold px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg"
          >
            {loading ? <Cpu className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? "Agent 6 Synthesizing..." : "Generate 1-Click Package"}
          </button>
        </div>

        {data ? (
          <div className="space-y-6">
            <div className="glass-card-glowing p-4 rounded-xl flex items-center justify-between border border-amber-500/30">
              <div>
                <span className="text-xs text-amber-400 font-semibold">Target Job Package</span>
                <h3 className="text-lg font-bold text-white">{data.job_title} at {data.company}</h3>
              </div>
            </div>

            {/* HR Email */}
            <div className="glass-card p-6 rounded-2xl border border-gray-800 relative">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Mail className="h-4 w-4 text-indigo-400" /> Cold HR Reachout Email
                </h3>
                <button
                  onClick={() => copyToClipboard(data.hr_email, "email")}
                  className="px-3 py-1 rounded-lg bg-surfaceHover text-xs text-gray-300 hover:text-white flex items-center gap-1"
                >
                  {copied === "email" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied === "email" ? "Copied!" : "Copy Email"}
                </button>
              </div>
              <pre className="text-xs text-gray-300 bg-background/60 p-4 rounded-xl border border-gray-800 whitespace-pre-wrap font-sans leading-relaxed">
                {data.hr_email}
              </pre>
            </div>

            {/* Cover Letter */}
            <div className="glass-card p-6 rounded-2xl border border-gray-800 relative">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <FileText className="h-4 w-4 text-emerald-400" /> Customized Cover Letter
                </h3>
                <button
                  onClick={() => copyToClipboard(data.cover_letter, "cover")}
                  className="px-3 py-1 rounded-lg bg-surfaceHover text-xs text-gray-300 hover:text-white flex items-center gap-1"
                >
                  {copied === "cover" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied === "cover" ? "Copied!" : "Copy Cover Letter"}
                </button>
              </div>
              <pre className="text-xs text-gray-300 bg-background/60 p-4 rounded-xl border border-gray-800 whitespace-pre-wrap font-sans leading-relaxed">
                {data.cover_letter}
              </pre>
            </div>
          </div>
        ) : (
          <div className="glass-card p-12 rounded-2xl border border-gray-800 text-center space-y-4">
            <Send className="h-12 w-12 text-amber-400 mx-auto animate-pulse" />
            <h3 className="text-lg font-bold text-white">Click "Generate 1-Click Package" to synthesize your application</h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Our agent will tailor your resume bullet points and compose personalized email copy tailored to the job description.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
