'use client';

import { Bot, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useState } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex gap-4 w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`relative max-w-[85%] px-5 py-4 text-sm group ${
          isUser 
            ? 'bg-[#7C3AED] text-white rounded-2xl rounded-tr-none shadow-lg' 
            : 'bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl rounded-tl-none text-slate-200'
        }`}
      >
        {!isUser && (
          <div className="flex items-center gap-2 mb-3">
            <div className="w-5 h-5 rounded bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] flex items-center justify-center">
              <span className="text-[8px] font-bold text-white">CX</span>
            </div>
            <span className="text-[10px] font-bold text-[#A855F7] uppercase tracking-widest">Chepkolex Intelligence</span>
          </div>
        )}
        
        {!isUser && (
          <button 
            onClick={copyToClipboard}
            className="absolute -right-10 top-2 p-1.5 text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity rounded bg-white/5 hover:bg-white/10"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          </button>
        )}
        
        <div className={`prose prose-sm dark:prose-invert max-w-none ${isUser ? 'text-white' : 'text-slate-200'} prose-p:leading-relaxed prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/10 prose-pre:shadow-xl`}>
          <ReactMarkdown>
            {message.content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
