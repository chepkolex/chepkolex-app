'use client';

import { useAuth } from '@/components/AuthProvider';
import { Button } from '@/components/ui/button';
import { Bot, MessageSquarePlus, LayoutDashboard, FileText, Files, Wrench, History, Settings, LogOut, ChevronRight, Zap } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Sidebar() {
  const { user, signOut } = useAuth();

  return (
    <aside className="w-64 border-r border-white/10 bg-black/40 h-full flex flex-col hidden md:flex">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.4)]">
            <Bot className="size-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Chepkolex AI</span>
        </div>

        {/* Navigation */}
        <Button variant="ghost" className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all mb-8 text-sm font-medium h-auto text-white group">
          <MessageSquarePlus className="size-4" />
          <span>New Chat</span>
        </Button>
      
        <nav className="space-y-1">
          <NavItem icon={<LayoutDashboard />} label="Dashboard" />
          <NavItem icon={<FileText />} label="Templates" />
          <NavItem icon={<Files />} label="Documents" />
          <NavItem icon={<Wrench />} label="AI Tools" />
          <NavItem icon={<History />} label="History" />
          <NavItem icon={<Settings />} label="Settings" />
        </nav>
      </div>

      <div className="mt-auto p-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#7C3AED]/20 to-[#A855F7]/5 border border-[#7C3AED]/30 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-[#7C3AED]/20 blur-2xl rounded-full" />
          <p className="text-xs font-semibold text-[#A855F7] uppercase tracking-wider mb-1 relative z-10 hidden md:block">Pro Access</p>
          <p className="text-xs text-slate-400 mb-3 relative z-10 leading-relaxed">
            Unlock premium workflow orchestration.
          </p>
          <Button className="w-full py-2 h-auto bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold rounded-lg transition-colors relative z-10 shadow-none border-0">
            Upgrade Now
          </Button>
        </div>

        <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-3">
          <Avatar className="w-9 h-9 bg-slate-800 border border-white/10">
            <AvatarImage src={user?.photoURL || undefined} />
            <AvatarFallback className="bg-slate-800 text-xs font-bold text-white">
              {user?.email?.[0].toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.displayName || 'User'}</p>
            <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
          </div>
          <Button variant="ghost" size="icon" className="size-6 text-slate-500 hover:text-white" onClick={signOut}>
            <LogOut className="size-4" />
          </Button>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-slate-200 text-sm group transition-colors">
      <div className="size-4 opacity-70 group-hover:opacity-100 *:size-full">
        {icon}
      </div>
      <span>{label}</span>
    </a>
  );
}
