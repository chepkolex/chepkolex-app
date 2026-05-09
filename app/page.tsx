'use client';

import { useAuth } from '@/components/AuthProvider';
import { Sidebar } from '@/components/Sidebar';
import { ChatWindow } from '@/components/ChatWindow';
import { Button } from '@/components/ui/button';
import { Bot, LogIn } from 'lucide-react';

export default function App() {
  const { user, signIn, loading } = useAuth();

  if (loading) {
    return <div className="h-screen w-full flex items-center justify-center bg-[#050507] text-slate-200">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center p-4 bg-[#050507] text-slate-200">
        <div className="w-full max-w-sm flex flex-col items-center gap-6 text-center">
          <div className="size-16 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center text-white shadow-[0_0_15px_rgba(124,58,237,0.4)]">
            <Bot className="size-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-white">Chepkolex AI Suite</h1>
            <p className="text-slate-400 text-sm">Internal dashboard and AI execution environment.</p>
          </div>
          <Button onClick={signIn} className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-xl h-11 transition-all border-0 shadow-none">
            <LogIn className="mr-2 size-4" />
            Login with Google
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#050507] text-slate-200 overflow-hidden selection:bg-[#7C3AED]/30">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full relative">
        <ChatWindow />
      </main>
    </div>
  );
}
