'use client';

import { useState, useRef, useEffect } from 'react';
import { Paperclip, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function InputBox({ onSend, disabled }: { onSend: (text: string) => void, disabled?: boolean }) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [text]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (text.trim() && !disabled) {
        onSend(text);
        setText('');
      }
    }
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#7C3AED]/30 to-[#A855F7]/30 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500 pointer-events-none"></div>
      <div className="relative flex items-center bg-black/50 border border-white/10 rounded-2xl p-2 pl-4 backdrop-blur-xl">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything..."
          className="flex-1 max-h-[200px] bg-transparent resize-none border-none focus:ring-0 text-sm py-2 text-white placeholder-slate-500 w-full outline-none leading-relaxed"
          rows={1}
        />
        
        <button 
          className="p-2 text-slate-400 hover:text-white shrink-0 hidden sm:block transition-colors"
        >
          <Paperclip className="size-5" />
        </button>
        
        <button 
          onClick={() => {
            if (text.trim() && !disabled) {
              onSend(text);
              setText('');
            }
          }}
          disabled={disabled || !text.trim()}
          className={`ml-2 p-2 rounded-xl shrink-0 transition-all ${
            text.trim() && !disabled
              ? 'bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]' 
              : 'bg-white/5 text-slate-500'
          }`}
        >
          <ArrowUp className="size-5" />
        </button>
      </div>
    </div>
  );
}
