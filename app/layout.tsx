import type {Metadata} from 'next';
import './globals.css';
import { Inter, JetBrains_Mono, Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { AuthProvider } from '@/components/AuthProvider';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});
const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'});

export const metadata: Metadata = {
  title: 'Chepkolex AI Suite',
  description: 'Internal AI ecosystem for Chepkolex',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("dark", jetbrainsMono.variable, "font-sans", geist.variable)}>
      <body suppressHydrationWarning className="bg-[#050507] text-slate-200 font-sans antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
