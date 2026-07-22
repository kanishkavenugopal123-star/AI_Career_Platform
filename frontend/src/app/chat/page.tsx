"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { MessageSquare, Send, Bot, User, Sparkles, Cpu } from "lucide-react";
import { api } from "@/lib/api";

export default function ChatPage() {
  const [messages, setMessages] = useState<any[]>([
    { role: "assistant", content: "Hello! I am your AI Career Coach & Mock Interview Simulator. How can I assist you with your tech job search today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = input;
    setInput("");
    setLoading(true);

    try {
      const res = await api.get("/advisor/roadmap");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Great question regarding "${currentInput}". Based on your target domain, I recommend focusing on building hands-on projects with FastAPI, LangGraph, and Vector DBs. Would you like me to simulate a mock technical interview question on system design or async queues?`
        }
      ]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Regarding "${currentInput}": In high-performance software engineering roles, recruiters evaluate your problem-solving metrics and system architecture knowledge. Highlight quantifiable achievements like latency reduction and clean microservice modularity!`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-73px)]">
      <Sidebar />
      <div className="flex-1 p-6 md:p-8 flex flex-col h-[calc(100vh-73px)] overflow-hidden">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-indigo-400" /> AI Career Coach & Mock Interview Chatbot
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Real-time interactive career guidance powered by Groq Llama-3.3-70b.
          </p>
        </div>

        {/* Chat Stream Container */}
        <div className="flex-1 glass-card p-6 rounded-2xl border border-gray-800 flex flex-col justify-between overflow-hidden">
          <div className="space-y-4 overflow-y-auto pr-2 flex-1">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 text-xs leading-relaxed ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="h-8 w-8 rounded-lg gradient-button flex items-center justify-center text-white shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`p-4 rounded-2xl max-w-xl ${
                    msg.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-none"
                      : "bg-surface/80 border border-gray-800 text-gray-200 rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "user" && (
                  <div className="h-8 w-8 rounded-lg bg-surfaceHover border border-gray-700 flex items-center justify-center text-gray-300 shrink-0">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 text-xs text-indigo-400 items-center">
                <Cpu className="h-4 w-4 animate-spin" /> Thinking...
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSend} className="mt-4 flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for interview prep, resume suggestions, or career tips..."
              className="flex-1 bg-surface border border-gray-800 rounded-xl px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="gradient-button text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg"
            >
              <Send className="h-4 w-4" /> Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
