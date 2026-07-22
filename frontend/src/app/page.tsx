"use client";
import Link from "next/link";
import { Sparkles, Cpu, Zap, Target, Bot, CheckCircle2, ArrowRight, ShieldCheck, Database, Layers } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-8 animate-float">
          <Sparkles className="h-4 w-4 text-indigo-400" />
          <span>IIT/NIT Hackathon Grade AI Multi-Agent Career Automation</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Land Your Dream Tech Job With <br />
          <span className="gradient-text">Autonomous Multi-Agent Intelligence</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          Stop wasting hundreds of hours searching jobs manually. Our 8 specialized **LangGraph AI Agents** automatically discover fresher opportunities, analyze resume ATS scores, match candidates deterministically, and generate high-converting application packages.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <Link
            href="/dashboard"
            className="gradient-button text-white font-semibold text-base px-8 py-4 rounded-xl flex items-center gap-3 shadow-xl hover:scale-105 transition transform"
          >
            Launch AI Dashboard <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/resume"
            className="glass-card hover:bg-surfaceHover text-gray-200 font-semibold text-base px-8 py-4 rounded-xl border border-gray-800 transition"
          >
            Upload Resume (ATS Check)
          </Link>
        </div>

        {/* Live Multi-Agent Architecture Badge */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          {[
            { title: "Agent 1: Collector", desc: "Jooble API Freshers", icon: Database, color: "text-blue-400" },
            { title: "Agent 3: Resume Intel", desc: "PyPDF & Vector Embedding", icon: Cpu, color: "text-emerald-400" },
            { title: "Agent 5: Match Engine", desc: "Multi-Factor Mathematical", icon: Target, color: "text-rose-400" },
            { title: "Agent 8: Coordinator", desc: "LangGraph DAG Orchestrator", icon: Layers, color: "text-indigo-400" },
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-4 rounded-xl border border-gray-800/80 hover:border-indigo-500/40 transition">
              <item.icon className={`h-5 w-5 mb-2 ${item.color}`} />
              <h4 className="text-xs font-bold text-gray-200">{item.title}</h4>
              <p className="text-[11px] text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-gray-800/60">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Enterprise Startup Features</h2>
          <p className="text-gray-400 text-sm">Engineered with Clean Repository Pattern & LangGraph DAG Graph</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-indigo-500/30 transition">
            <div className="h-10 w-10 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
              <Bot className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">ATS Score Breakdown</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Extracts tech stack, experience duration, education, and soft skills with zero-shot Groq Llama-3.3-70b parser.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-indigo-500/30 transition">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Deterministic Vector Match</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Uses cosine similarity embeddings from ChromaDB mixed with keyword overlap ratio for transparent 0-100% scores.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-indigo-500/30 transition">
            <div className="h-10 w-10 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center mb-4">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">1-Click App Package</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Generates customized ATS-tailored resume markdown, compelling cover letter, and personalized cold HR reachout email.
            </p>
          </div>
        </div>
      </section>

      {/* Hackathon Footer */}
      <footer className="border-t border-gray-800/80 py-8 text-center text-xs text-gray-500">
        <p>Built for IIT/NIT Hackathons • LangGraph • FastAPI • Next.js 14 • Groq LLM • PostgreSQL</p>
      </footer>
    </div>
  );
}
