"use client";
import Link from "next/link";
import { Cpu, Sparkles, User, FileText, Briefcase, Zap } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 glass-card border-b border-gray-800/80 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl gradient-button flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <Cpu className="h-5 w-5 text-white animate-pulse" />
        </div>
        <div>
          <span className="text-xl font-bold gradient-text tracking-wide">CareerIntelligence</span>
          <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            LangGraph Multi-Agent
          </span>
        </div>
      </Link>

      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
        <Link href="/dashboard" className="hover:text-indigo-400 transition flex items-center gap-1.5">
          <Zap className="h-4 w-4 text-indigo-400" /> Dashboard
        </Link>
        <Link href="/resume" className="hover:text-indigo-400 transition flex items-center gap-1.5">
          <FileText className="h-4 w-4 text-emerald-400" /> ATS Resume
        </Link>
        <Link href="/jobs" className="hover:text-indigo-400 transition flex items-center gap-1.5">
          <Briefcase className="h-4 w-4 text-purple-400" /> Job Matches
        </Link>
        <Link href="/skill-gap" className="hover:text-indigo-400 transition flex items-center gap-1.5">
          <Sparkles className="h-4 w-4 text-rose-400" /> Skill Gap
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <Link
          href="/resume"
          className="gradient-button text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-2 shadow-md hover:scale-105 transition transform"
        >
          <Sparkles className="h-3.5 w-3.5" /> Upload Resume
        </Link>
        <Link href="/login" className="p-2 rounded-lg bg-surfaceHover text-gray-300 hover:text-white border border-gray-800">
          <User className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
