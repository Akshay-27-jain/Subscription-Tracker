'use client';

import Link from 'next/link';
import { Home, ArrowLeft, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col items-center justify-center p-4 text-center select-none">
      
      {/* Glow background */}
      <div className="absolute w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-md space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center mx-auto shadow-glow animate-bounce">
          <Sparkles className="w-8 h-8 text-white" />
        </div>

        <div className="space-y-2">
          <h1 className="heading-font text-6xl font-extrabold text-white">404</h1>
          <h2 className="heading-font text-2xl font-bold text-slate-200">Page Not Found</h2>
          <p className="text-xs text-slate-400">
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-2xl bg-sky-400 text-black font-bold text-xs shadow-lg hover:bg-sky-300 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 text-slate-200 font-bold text-xs hover:bg-zinc-800 transition-all"
          >
            <span>Go to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
