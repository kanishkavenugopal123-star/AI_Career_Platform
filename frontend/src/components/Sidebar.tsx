"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileCheck, Target, Sparkles, Send, MessageSquare, Settings, ShieldCheck } from "lucide-react";

const MENU_ITEMS = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Resume & ATS Analysis", href: "/resume", icon: FileCheck },
  { name: "Job Matches Matrix", href: "/jobs", icon: Target },
  { name: "Skill Gap Radar", href: "/skill-gap", icon: Sparkles },
  { name: "App Package Generator", href: "/application", icon: Send },
  { name: "AI Career Coach", href: "/chat", icon: MessageSquare },
  { name: "Admin Analytics", href: "/admin", icon: ShieldCheck },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 glass-card border-r border-gray-800/80 min-h-[calc(100vh-73px)] p-4 hidden lg:block">
      <div className="space-y-1">
        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Multi-Agent Suite
        </div>
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 shadow-md"
                  : "text-gray-400 hover:bg-surfaceHover hover:text-gray-200"
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? "text-indigo-400" : "text-gray-500"}`} />
              {item.name}
            </Link>
          );
        })}
      </div>

      <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-indigo-950/40 to-purple-950/40 border border-indigo-800/30">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold mb-1">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" /> Hackathon Pro Active
        </div>
        <p className="text-[11px] text-gray-400 leading-relaxed">
          Powered by 8 autonomous LangGraph agents using Groq Llama-3.3-70b & ChromaDB.
        </p>
      </div>
    </aside>
  );
}
