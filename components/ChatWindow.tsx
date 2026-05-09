'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import { Sparkles, FileText, Code2, Briefcase } from 'lucide-react';
import { InputBox } from './InputBox';
import { MessageBubble } from './MessageBubble';
import { GoogleGenAI } from '@google/genai';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function ChatWindow() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const newUserMsg: Message = { id: crypto.randomUUID(), role: 'user', content: text };
    setMessages(prev => [...prev, newUserMsg]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      
      const chatContext = messages.map(m => `${m.role}: ${m.content}`).join('\n');
      
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `You are Chepkolex AI, a digital operator for business and code. You never identify as Gemini or Google.
        Previous context:
        ${chatContext}
        User: ${text}`
      });

      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response.text || 'No response.'
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: "An error occurred executing your request." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActions = [
    { title: "Write Blog Post", desc: "Generate SEO optimized content", icon: <FileText className="size-5" />, iconColor: "text-blue-400", bgColor: "bg-blue-500/10" },
    { title: "Code Assistant", desc: "Debug or refactor your scripts", icon: <Code2 className="size-5" />, iconColor: "text-purple-400", bgColor: "bg-purple-500/10" },
    { title: "Business Plan", desc: "Strategic growth workflows", icon: <Briefcase className="size-5" />, iconColor: "text-orange-400", bgColor: "bg-orange-500/10" },
  ];

  return (
    <div className="flex flex-col h-full bg-[radial-gradient(circle_at_50%_-20%,_#1e1b4b_0%,_#050507_60%)] w-full relative">
      {/* Main scrollable area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-12 pt-8 pb-48" ref={scrollRef}>
        <div className="max-w-4xl mx-auto flex flex-col gap-8 w-full">
          
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 pb-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Hello, {user?.displayName?.split(' ')[0] || 'Chepkolex'}! 👋</h1>
              <p className="text-slate-400 text-lg">How can I help your business grow today?</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 w-full max-w-3xl">
                {quickActions.map((action, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSend(action.title)}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#7C3AED]/50 hover:bg-white/[0.08] transition-all text-left flex flex-col group relative overflow-hidden"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${action.bgColor} ${action.iconColor} group-hover:scale-110 transition-transform relative z-10`}>
                      {action.icon}
                    </div>
                    <p className="font-medium text-sm text-white relative z-10">{action.title}</p>
                    <p className="text-[11px] text-slate-500 mt-1 relative z-10">{action.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {messages.map((m) => (
                <MessageBubble key={m.id} message={m} />
              ))}
              {isTyping && (
                <div className="flex items-end gap-3 self-start mr-12 opacity-50">
                  <div className="px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none">
                    <div className="flex gap-1.5 items-center h-4">
                      <div className="size-1.5 rounded-full bg-zinc-500 animate-bounce" />
                      <div className="size-1.5 rounded-full bg-zinc-500 animate-bounce" style={{animationDelay: "0.15s"}} />
                      <div className="size-1.5 rounded-full bg-zinc-500 animate-bounce" style={{animationDelay: "0.3s"}} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Input area stuck to bottom */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:px-12 bg-transparent pb-6 pt-12 pointer-events-none">
        <div className="max-w-4xl mx-auto pointer-events-auto">
          <div className="grid grid-cols-4 gap-4 mb-4 hidden lg:grid">
            <div className="px-4 py-2 bg-white/[0.02] rounded-lg border border-white/5 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">Fast Engine</span>
            </div>
            <div className="px-4 py-2 bg-white/[0.02] rounded-lg border border-white/5 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#7C3AED]"></div>
              <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">Orchestrator v2</span>
            </div>
            <div className="px-4 py-2 bg-white/[0.02] rounded-lg border border-white/5 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">Vault Secure</span>
            </div>
            <div className="px-4 py-2 bg-white/[0.02] rounded-lg border border-white/5 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">Productivity X</span>
            </div>
          </div>
          <InputBox onSend={handleSend} disabled={isTyping} />
          <p className="text-center text-[10px] text-slate-600 mt-4">
            Internal AI Operating System v2.4.0 — {user?.displayName || 'Denis Kipkoech'} Business Environment Active
          </p>
        </div>
      </div>
    </div>
  );
}
