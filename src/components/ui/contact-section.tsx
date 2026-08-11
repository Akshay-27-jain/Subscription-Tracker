'use client';

import { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Query');
  const [message, setMessage] = useState('');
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
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
      
      <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30">
          Get In Touch
        </span>
        <h2 className="heading-font text-3xl sm:text-5xl font-extrabold text-white">
          Contact Our AI Engineering Team
        </h2>
        <p className="text-sm text-slate-400">
          Have questions about enterprise integrations, security, or custom pricing? We reply in less than 15 minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Left Info Badges */}
        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Email Engineering</h3>
            <p className="text-xs text-slate-400 font-mono">support@subtrack.ai</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Security & Privacy</h3>
            <p className="text-xs text-slate-400">Bank-grade AES-256 encrypted payload safety.</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800 shadow-xl space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-white">Live Support</h3>
            <p className="text-xs text-slate-400">24/7 dedicated SaaS optimization experts.</p>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="md:col-span-2 p-8 rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl space-y-6">
          {sent ? (
            <div className="p-8 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="heading-font text-xl font-bold text-white">Message Sent Successfully!</h3>
              <p className="text-xs text-slate-300">
                Thank you, <strong>{name}</strong>! Our engineering team has received your message at <strong>{email}</strong> and will respond within 15 minutes.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Akshay Jain"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="akshay@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Subject Category
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="General Query">General Inquiry</option>
                  <option value="Enterprise Integration">Enterprise & Team Plans</option>
                  <option value="Security Audit">Security & Compliance</option>
                  <option value="Feature Request">Feature Request</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help optimize your subscription stack?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-sm shadow-lg hover:shadow-glow transition-all flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
