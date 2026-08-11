'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Mail, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      <div className="w-full max-w-md relative z-10 space-y-6">
        
        {/* Back to Home Button */}
        <div className="flex justify-start">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-zinc-400 hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Logo Branding */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="heading-font text-2xl font-bold text-white">
              SubTrack <span className="text-sky-400">AI</span>
            </span>
          </Link>
          <h1 className="heading-font text-2xl font-extrabold text-white">
            Reset Password
          </h1>
          <p className="text-xs text-zinc-400">
            Enter your email and we&apos;ll send you a password reset magic link.
          </p>
        </div>

        {/* Card */}
        <div className="p-8 rounded-3xl bg-zinc-950/90 border border-zinc-800 shadow-2xl backdrop-blur-xl space-y-6">
          
          {sent ? (
            <div className="p-4 rounded-2xl bg-emerald-500/20 text-emerald-400 text-xs font-bold space-y-2 text-center">
              <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400" />
              <div>Password reset email dispatched to <strong>{email}</strong>!</div>
              <p className="text-[11px] font-normal text-zinc-300">Check your inbox for step-by-step instructions to create a new password.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-sky-400" />
                  <input
                    type="email"
                    required
                    placeholder="akshay@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-2xl bg-sky-400 text-black font-bold text-sm hover:bg-sky-300 shadow-lg hover:shadow-glow transition-all flex items-center justify-center space-x-2"
              >
                <span>{loading ? 'Sending Link...' : 'Send Reset Link'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

        </div>

        <p className="text-center text-xs text-zinc-400">
          Remembered password?{' '}
          <Link href="/sign-in" className="font-bold text-sky-400 hover:underline">
            Back to sign in
          </Link>
        </p>

      </div>
    </div>
  );
}
