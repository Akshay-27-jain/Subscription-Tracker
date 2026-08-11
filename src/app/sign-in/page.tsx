'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { SubSphereWordmark } from '@/components/ui/logo';
import { Sparkles, ArrowRight, Mail, Lock, CheckCircle2, AlertCircle } from 'lucide-react';

function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMethod, setAuthMethod] = useState<'password' | 'magic-link'>('password');
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get('verified') === 'false') {
      setErrorMessage('Server-side verification required. Please sign in to access the Dashboard.');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      // Call Server-Side Verification Endpoint
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, action: 'signin' }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (authMethod === 'magic-link') {
          setMagicLinkSent(true);
          setTimeout(() => {
            router.push('/dashboard');
          }, 1500);
        } else {
          router.push('/dashboard');
        }
      } else {
        setErrorMessage(data.error || 'Server-side verification failed. Please check credentials.');
      }
    } catch (err: any) {
      setErrorMessage('Network or server error during verification.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md relative z-10 space-y-6">
      
      {/* Logo Branding */}
      <div className="text-center space-y-2">
        <Link href="/" className="inline-flex items-center space-x-3 group justify-center">
          <SubSphereWordmark size="lg" showTagline />
        </Link>
        <h1 className="heading-font text-2xl font-extrabold text-white">
          Server Authentication Verification
        </h1>
        <p className="text-xs text-zinc-400">
          Sign in to verify your identity on the server and access your dashboard.
        </p>
      </div>

      {/* Server Verification Error Notice */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center space-x-2 animate-bounce">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form Card */}
      <div className="p-8 rounded-3xl bg-zinc-950/90 border border-zinc-800 shadow-2xl backdrop-blur-xl space-y-6">
        
        {/* Mode Switcher */}
        <div className="flex p-1 rounded-xl bg-zinc-900 border border-zinc-800">
          <button
            type="button"
            onClick={() => setAuthMethod('password')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              authMethod === 'password' ? 'bg-sky-400 text-black' : 'text-zinc-400'
            }`}
          >
            Password Login
          </button>
          <button
            type="button"
            onClick={() => setAuthMethod('magic-link')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
              authMethod === 'magic-link' ? 'bg-sky-400 text-black' : 'text-zinc-400'
            }`}
          >
            Magic Link ✨
          </button>
        </div>

        {magicLinkSent ? (
          <div className="p-4 rounded-2xl bg-emerald-500/20 text-emerald-400 text-xs font-bold space-y-2 text-center">
            <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400" />
            <div>Server session verified! Redirecting to Dashboard...</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1">
                Email Address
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

            {authMethod === 'password' && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Password
                  </label>
                  <Link href="/forgot-password" className="text-xs font-semibold text-sky-400 hover:underline">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-3 text-sky-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-sky-400 text-black font-bold text-sm hover:bg-sky-300 shadow-lg hover:shadow-glow transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <span>{loading ? 'Verifying on Server...' : authMethod === 'magic-link' ? 'Verify & Send Magic Link' : 'Verify & Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

      </div>

      {/* Bottom Link */}
      <p className="text-center text-xs text-zinc-400">
        Need an account?{' '}
        <Link href="/sign-up" className="font-bold text-sky-400 hover:underline">
          Register for server verification
        </Link>
      </p>

    </div>
  );
}

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <Suspense fallback={<div className="text-white text-xs">Loading authentication server...</div>}>
        <SignInForm />
      </Suspense>
    </div>
  );
}
