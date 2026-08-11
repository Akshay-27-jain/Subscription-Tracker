'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SubSphereWordmark } from '@/components/ui/logo';
import { ArrowRight, Menu, X, Sparkles, CreditCard, Brain } from 'lucide-react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-black/85 border-b border-zinc-800/70 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="group hover:opacity-90 transition-opacity">
          <SubSphereWordmark size="md" showTagline />
        </Link>

        {/* Desktop Navigation Links */}
        {!isDashboard && (
          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold uppercase tracking-wider">
            <a href="#money-flow" className="text-zinc-400 hover:text-sky-400 transition-colors flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>3D Money Flow</span>
            </a>
            <a href="#subscriptions" className="text-zinc-400 hover:text-sky-400 transition-colors flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
              <span>Subscriptions</span>
            </a>
            <a href="#intelligence" className="text-zinc-400 hover:text-sky-400 transition-colors flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5 text-indigo-400" />
              <span>Intelligence</span>
            </a>
          </nav>
        )}

        {/* Right CTA */}
        <div className="flex items-center space-x-3">
          {!isDashboard ? (
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Link
                href="/sign-in"
                className="px-4 py-2 rounded-xl text-zinc-300 text-xs font-semibold hover:bg-zinc-900 transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-black font-bold text-xs shadow-md transition-all hover:scale-105"
                style={{ boxShadow: '0 0 16px rgba(56,189,248,0.25)' }}
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <Link
              href="/"
              className="hidden sm:inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-zinc-900 text-zinc-200 text-xs font-semibold hover:bg-zinc-800 transition-all border border-zinc-800"
            >
              <span>Landing Page</span>
            </Link>
          )}

          {/* Mobile Menu Button */}
          {!isDashboard && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-zinc-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && !isDashboard && (
        <div className="md:hidden px-4 pt-2 pb-6 space-y-3 bg-black/95 border-b border-zinc-800">
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-200 font-medium">Features</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-200 font-medium">About Us</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-zinc-200 font-medium">Contact Us</a>
          <div className="pt-2 flex flex-col space-y-2">
            <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)} className="w-full flex items-center justify-center py-2.5 rounded-xl border border-zinc-800 text-zinc-200 text-xs font-bold">
              Sign In
            </Link>
            <Link href="/sign-up" onClick={() => setMobileMenuOpen(false)} className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-sky-400 text-black font-bold text-xs">
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
