'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/ui/navbar';
import { RevolvingSubscriptionWheel } from '@/components/ui/revolving-subscription-wheel';
import { SubscriptionLogo } from '@/components/ui/subscription-logo';
import { AboutSection } from '@/components/ui/about-section';
import { ContactSection } from '@/components/ui/contact-section';
import { ParticleBackground } from '@/components/ui/particle-background';
import { ScrollReveal, AnimatedCounter } from '@/lib/ui-hooks';
import {
  Sparkles, ShieldCheck, Zap, TrendingDown, BellRing, CreditCard,
  BarChart3, Calendar, ArrowRight, Box, Star, Users, Trophy,
  CheckCircle2
} from 'lucide-react';

// Interactive 3D Tilt Card for Landing Page Features
function FeatureCard({ icon: Icon, color, title, description, badge }: {
  icon: any; color: string; title: string; description: string; badge?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});
  const [lightStyle, setLightStyle] = useState({});
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    setStyle({
      transform: `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale(1.03) translateZ(10px)`,
      boxShadow: `0 20px 50px -10px ${color}40, 0 0 20px -5px ${color}20`,
      transition: 'transform 0.08s ease-out, box-shadow 0.2s',
    });
    setLightStyle({
      background: `radial-gradient(circle at ${((x + 1) / 2) * 100}% ${((y + 1) / 2) * 100}%, ${color}18, transparent 65%)`,
    });
  };

  const handleLeave = () => {
    setHovered(false);
    setStyle({
      transform: 'perspective(800px) rotateX(0) rotateY(0) scale(1)',
      transition: 'transform 0.5s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s',
      boxShadow: '0 10px 30px -10px rgba(0,0,0,0.15)',
    });
    setLightStyle({});
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={style}
      className="relative p-6 rounded-3xl bg-zinc-950 border border-zinc-800 overflow-hidden cursor-pointer"
    >
      {/* Specular light layer */}
      <div className="absolute inset-0 pointer-events-none" style={lightStyle} />
      {/* Glow bar top */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)`, opacity: hovered ? 1 : 0.4 }} />

      <div className="relative z-10 space-y-3">
        {badge && (
          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/20">
            {badge}
          </span>
        )}
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${color}20` }}>
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <h3 className="heading-font text-xl font-bold text-white">{title}</h3>
        <p className="text-sm text-zinc-300 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

// Counter stat that counts up on page load
function StatCounter({ value, label, prefix = '', suffix = '' }: { value: number; label: string; prefix?: string; suffix?: string }) {
  return (
    <div className="text-center space-y-1">
      <div className="heading-font text-3xl sm:text-4xl font-extrabold text-white">
        {prefix}<span className="text-sky-400">{value.toLocaleString()}</span>{suffix}
      </div>
      <div className="text-xs text-zinc-400 font-medium">{label}</div>
    </div>
  );
}

export default function LandingPage() {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Scroll progress bar state
  const [scrollProgress, setScrollProgress] = useState(0);
  useEffect(() => {
    const handler = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) setSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 selection:bg-sky-500 selection:text-black">
      {/* Scroll Progress Bar */}
      <div
        className='fixed top-0 left-0 z-[60] h-[3px] bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 transition-all duration-75 pointer-events-none'
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Particle Canvas Background */}
      <ParticleBackground />

      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black">
        
        {/* Multi-layer Background Radial Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-8">
          
          {/* Animated Badge */}
          <ScrollReveal direction='fade'>
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-zinc-900/90 border border-sky-500/30 text-xs font-bold shadow-md hover:scale-105 transition-transform cursor-default" style={{ boxShadow: '0 0 20px rgba(56,189,248,0.15)' }}>
              <Box className="w-4 h-4 text-sky-400 animate-bounce" />
              <span className="text-slate-200">SubSphere — Subscription OS</span>
              <span className="text-sky-400 font-extrabold">• See where your money goes</span>
            </div>
          </ScrollReveal>

          {/* Main Headline */}
          <div className="space-y-2">
            <ScrollReveal direction='up' delay={100}>
              <h1 className="heading-font text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12]">
                See where your money goes.
                <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                  {' '}3D Money Flow & AI Intelligence.
                </span>
              </h1>
            </ScrollReveal>
            <ScrollReveal direction='up' delay={200}>
              <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed pt-2">
                SubSphere is the ultimate Subscription OS. Track cash outflow in real-time 3D, manage active plans and upcoming renewals, and harness AI Intelligence to eliminate SaaS waste.
              </p>
            </ScrollReveal>
          </div>

          {/* High-Level Concept Pillars Bar */}
          <ScrollReveal direction='up' delay={250}>
            <div id="money-flow" className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 backdrop-blur-md">
              <div className="p-3 rounded-xl bg-zinc-900/60 border border-sky-500/20 text-left space-y-1">
                <div className="text-[10px] font-bold text-sky-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Core Pillar 1
                </div>
                <div className="text-sm font-extrabold text-white">3D MONEY FLOW</div>
                <div className="text-[11px] text-zinc-400">Income → SubSphere → Spending Stream</div>
              </div>

              <div id="subscriptions" className="p-3 rounded-xl bg-zinc-900/60 border border-emerald-500/20 text-left space-y-1">
                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" /> Core Pillar 2
                </div>
                <div className="text-sm font-extrabold text-white">SUBSCRIPTIONS</div>
                <div className="text-[11px] text-zinc-400">Active Plans & Upcoming Renewals Matrix</div>
              </div>

              <div id="intelligence" className="p-3 rounded-xl bg-zinc-900/60 border border-indigo-500/20 text-left space-y-1">
                <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5" /> Core Pillar 3
                </div>
                <div className="text-sm font-extrabold text-white">INTELLIGENCE</div>
                <div className="text-[11px] text-zinc-400">Analytics Telemetry & AI Insights Engine</div>
              </div>
            </div>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal direction='up' delay={300}>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-2xl bg-sky-400 text-black font-bold text-base shadow-xl hover:shadow-sky-400/30 hover:scale-105 transition-all"
                style={{ boxShadow: '0 0 30px rgba(56,189,248,0.25)' }}
              >
                <span>Launch SubSphere OS</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl bg-zinc-900 border border-zinc-700 text-white font-bold text-base hover:border-zinc-500 hover:scale-105 transition-all"
              >
                <Sparkles className="w-5 h-5 text-sky-400" />
                <span>Explore Features</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Social Proof Strip */}
          <ScrollReveal direction='fade' delay={400}>
            <div className="flex items-center justify-center space-x-4 text-xs text-zinc-400">
              <div className="flex items-center space-x-1.5">
                <div className="flex -space-x-1.5">
                  {['AJ', 'SK', 'MR', 'PN'].map((init, i) => (
                    <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-500 to-blue-600 border-2 border-black flex items-center justify-center text-[9px] font-bold text-white">{init}</div>
                  ))}
                </div>
                <span>45,000+ teams</span>
              </div>
              <div className="w-px h-4 bg-zinc-700" />
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}
                <span className="ml-1">4.9/5 rating</span>
              </div>
              <div className="w-px h-4 bg-zinc-700" />
              <div className="flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>No credit card required</span>
              </div>
            </div>
          </ScrollReveal>

          {/* REVOLVING 3D SUBSCRIPTION WHEEL */}
          <div className="mt-4">
            <RevolvingSubscriptionWheel />
          </div>

          {/* Live Interactive Preview Box */}
          <div className="mt-10 relative max-w-5xl mx-auto rounded-3xl p-3 bg-gradient-to-b from-sky-500/15 to-black border border-zinc-800 shadow-2xl backdrop-blur-xl" style={{ boxShadow: '0 0 60px rgba(56,189,248,0.08), inset 0 1px 0 rgba(255,255,255,0.05)' }}>
            
            {/* Browser Top Bar */}
            <div className="h-9 px-4 rounded-t-2xl bg-zinc-950 flex items-center justify-between border-b border-zinc-800">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[11px] font-mono text-zinc-400">app.subtrack.ai/dashboard</span>
              <div className="w-12" />
            </div>

            {/* Mock Dashboard Grid */}
            <div className="p-6 bg-black rounded-b-2xl grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              {[
                { label: 'Monthly Spend', value: '₹45,825', change: '-12.4%', sub: '10 Active Subscriptions', changeColor: 'text-emerald-400' },
                { label: 'AI Savings Potential', value: '₹28,500/yr', change: '⚡ 3 Ready', sub: '3 Optimizations Ready', changeColor: 'text-amber-400' },
                { label: 'Next Renewal', value: '3 Days', change: '⚠', sub: 'Midjourney Pro (₹4,999)', changeColor: 'text-red-400' },
              ].map((card, i) => (
                <div key={i} className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-sky-500/40 transition-all hover:scale-[1.02] cursor-pointer">
                  <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
                    <span>{card.label}</span>
                    <span className={card.changeColor + ' font-bold'}>{card.change}</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">{card.value}</div>
                  <div className={`text-[11px] mt-1 ${i === 2 ? 'text-red-400 font-bold' : 'text-zinc-400'}`}>{card.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="py-16 border-y border-zinc-800/80 bg-zinc-950/50 backdrop-blur-sm relative z-10">
        <ScrollReveal direction='fade'>
          <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-1">
              <AnimatedCounter value={45000} suffix='+' className='heading-font text-3xl sm:text-4xl font-extrabold' />
              <div className="text-xs text-zinc-400 font-medium">Teams Onboarded</div>
            </div>
            <div className="text-center space-y-1">
              <AnimatedCounter value={28} prefix='₹' suffix='K' className='heading-font text-3xl sm:text-4xl font-extrabold text-sky-400' />
              <div className="text-xs text-zinc-400 font-medium">Avg Monthly Savings</div>
            </div>
            <div className="text-center space-y-1">
              <AnimatedCounter value={1000} suffix='+' className='heading-font text-3xl sm:text-4xl font-extrabold text-white' />
              <div className="text-xs text-zinc-400 font-medium">SaaS Platforms Tracked</div>
            </div>
            <div className="text-center space-y-1">
              <AnimatedCounter value={98} suffix='%' className='heading-font text-3xl sm:text-4xl font-extrabold text-white' />
              <div className="text-xs text-zinc-400 font-medium">Customer Satisfaction</div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* LOGO MARQUEE & SUPPORTED APPS DIRECTORY */}
      <section className="py-16 border-b border-zinc-800/80 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              1,000+ Platforms Supported
            </span>
            <h2 className="heading-font text-3xl sm:text-4xl font-extrabold text-white">
              Track subscriptions across every app you use.
            </h2>
            <p className="text-sm text-zinc-400">
              SubSphere automatically detects logos, billing schedules, and pricing tiers for all major SaaS, cloud, AI, and streaming services.
            </p>
          </div>

          {/* App Grid Showcase */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'ChatGPT Plus', cat: 'AI & Tools', price: '₹1,999/mo', color: '#FF5B5B' },
              { name: 'Netflix 4K', cat: 'Entertainment', price: '₹649/mo', color: '#58B368' },
              { name: 'Spotify Family', cat: 'Music', price: '₹179/mo', color: '#10B981' },
              { name: 'AWS Cloud', cat: 'DevOps', price: '₹11,800/mo', color: '#466A9C' },
              { name: 'GitHub Enterprise', cat: 'Developer', price: '₹21,000/yr', color: '#8EA9DC' },
              { name: 'Figma Pro', cat: 'Design', price: '₹3,750/mo', color: '#F5A623' },
              { name: 'Notion AI', cat: 'Productivity', price: '₹1,499/mo', color: '#7F8F79' },
              { name: 'Claude Pro', cat: 'AI & Tools', price: '₹1,650/mo', color: '#A78BFA' },
              { name: 'Vercel Pro', cat: 'Hosting', price: '₹1,650/mo', color: '#38BDF8' },
              { name: 'Slack Pro', cat: 'Communication', price: '₹550/mo', color: '#E11D48' },
              { name: 'Midjourney', cat: 'Generative AI', price: '₹4,999/mo', color: '#F43F5E' },
              { name: 'Adobe Creative', cat: 'Creative Suite', price: '₹4,230/mo', color: '#F59E0B' },
              { name: 'Zoom One', cat: 'Meetings', price: '₹1,320/mo', color: '#0EA5E9' },
              { name: 'Cursor AI', cat: 'Dev Tools', price: '₹1,650/mo', color: '#6366F1' },
              { name: 'Disney+ Hotstar', cat: 'Streaming', price: '₹1,499/yr', color: '#34D399' },
              { name: 'YouTube Premium', cat: 'Video', price: '₹149/mo', color: '#EF4444' },
              { name: 'Apple One', cat: 'Services', price: '₹365/mo', color: '#94A3B8' },
              { name: 'Perplexity Pro', cat: 'Search AI', price: '₹1,650/mo', color: '#38BDF8' },
            ].map((app) => (
              <div
                key={app.name}
                className="p-3.5 rounded-2xl bg-zinc-950/80 border border-zinc-800/80 hover:border-sky-500/40 transition-all hover:scale-105 flex flex-col justify-between space-y-3 cursor-pointer group shadow-lg"
              >
                <div className="flex items-center space-x-2.5">
                  <SubscriptionLogo name={app.name} size={36} color={app.color} />
                  <div className="truncate">
                    <div className="text-xs font-bold text-white truncate group-hover:text-sky-400 transition-colors">
                      {app.name}
                    </div>
                    <div className="text-[10px] text-zinc-500 font-medium">{app.cat}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-zinc-900 text-[10px]">
                  <span className="font-mono font-bold text-zinc-300">{app.price}</span>
                  <span className="text-sky-400 font-extrabold group-hover:translate-x-0.5 transition-transform">Auto Track →</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FEATURE BENTO GRID */}
      <section id="features" className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30">
            Engineered For Control
          </span>
          <h2 className="heading-font text-3xl sm:text-5xl font-extrabold text-white">
            Everything you need to eliminate SaaS waste.
          </h2>
          <p className="text-base text-zinc-400">
            Designed for individuals, freelancers, and growing tech teams who demand clarity over software overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Row 1 */}
          <ScrollReveal direction='up' delay={0} className="md:col-span-2">
            <FeatureCard
              icon={Sparkles}
              color="#38BDF8"
              title="AI-Powered Savings Engine"
              description="SubTrack AI continually analyzes billing cycles, seat utilization, and price changes. Get instant actionable recommendations to switch to annual tiers, drop dormant seats, or downgrade unused features."
              badge="⚡ Most Popular"
            />
          </ScrollReveal>
          <ScrollReveal direction='up' delay={80}>
            <FeatureCard
              icon={BellRing}
              color="#FBBF24"
              title="Zero Surprise Auto-Renewals"
              description="Multi-stage reminder alerts (30d, 15d, 7d, 3d, 1d) delivered straight to your email, push, or Slack before any charge occurs."
            />
          </ScrollReveal>

          {/* Row 2 */}
          <ScrollReveal direction='up' delay={160}>
            <FeatureCard
              icon={Calendar}
              color="#38BDF8"
              title="Unified Calendar View"
              description="See every recurring expense on a clean interactive calendar. Plan cash flows and anticipate high renewal months effortlessly."
            />
          </ScrollReveal>
          <ScrollReveal direction='up' delay={240} className="md:col-span-2">
            <FeatureCard
              icon={BarChart3}
              color="#34D399"
              title="Comprehensive Category & Budget Analytics"
              description="Break down costs by category (AI, Infrastructure, Design, Streaming) and set hard monthly ceiling alerts to keep overall software spend within strict budget guardrails."
            />
          </ScrollReveal>

          {/* Row 3 */}
          <ScrollReveal direction='up' delay={320}>
            <FeatureCard
              icon={Trophy}
              color="#A78BFA"
              title="Gamification & Achievements"
              description="Level up from SaaS Novice to Enterprise Auditor. Earn badges, unlock achievements, and celebrate every optimization with confetti!"
              badge="🎮 New"
            />
          </ScrollReveal>
          <ScrollReveal direction='up' delay={400}>
            <FeatureCard
              icon={ShieldCheck}
              color="#F472B6"
              title="Free Trial Guard"
              description="Never get charged again by a forgotten trial. SubTrack flags and watches all trials in real-time with early-exit alerts."
            />
          </ScrollReveal>
          <ScrollReveal direction='up' delay={480}>
            <FeatureCard
              icon={Users}
              color="#FB923C"
              title="Team Collaboration"
              description="Share subscription data, budgets, and AI recommendations across your entire finance team. Single source of truth for every SaaS expense."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <AboutSection />

      {/* CONTACT US SECTION */}
      <ContactSection />

      {/* NEWSLETTER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-sky-500/20 via-blue-600/20 to-zinc-950 border border-zinc-800 shadow-xl text-center space-y-6">
          <Sparkles className="w-10 h-10 text-sky-400 mx-auto animate-pulse" />
          <h2 className="heading-font text-2xl sm:text-4xl font-extrabold text-white">
            Get Weekly SaaS Cost Optimization Insights
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-lg mx-auto">
            Join 45,000+ software founders and finance heads receiving our breakdown on rising SaaS pricing trends and open-source alternatives.
          </p>

          {subscribed ? (
            <div className="p-4 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-sm flex items-center justify-center space-x-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Thanks for subscribing! You are now on the VIP list.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your work email..."
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-sky-400 text-black font-bold text-sm hover:bg-sky-300 shadow-md transition-all hover:scale-105"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-zinc-800 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 text-black flex items-center justify-center font-bold text-sm" style={{ boxShadow: '0 0 12px rgba(56,189,248,0.4)' }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="heading-font text-base font-bold text-white">
              SubTrack <span className="text-sky-400">AI</span>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs text-zinc-400 font-medium">
            <a href="#features" className="hover:text-sky-400 transition-colors">Features</a>
            <a href="#about" className="hover:text-sky-400 transition-colors">About Us</a>
            <a href="#contact" className="hover:text-sky-400 transition-colors">Contact Us</a>
          </div>

          <div className="text-xs text-zinc-500 font-mono">
            © 2026 SubTrack AI Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
