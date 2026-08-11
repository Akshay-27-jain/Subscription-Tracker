'use client';

import { useState, useEffect } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Play, Pause, Zap, CheckCircle2 } from 'lucide-react';
import { SubscriptionLogo } from '@/components/ui/subscription-logo';

interface SubItem {
  id: string;
  name: string;
  price: string;
  cycle: string;
  logo: string;
  category: string;
  savings: string;
  color: string;
}

const REVOLVING_SUBS_INR: SubItem[] = [
  { id: '1', name: 'ChatGPT Plus', price: '₹1,999', cycle: '/mo', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg', category: 'AI Assistant', savings: 'Save ₹3,999/yr on annual', color: '#10A37F' },
  { id: '2', name: 'Figma Organization', price: '₹3,750', cycle: '/mo', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg', category: 'UI/UX Design', savings: 'Save ₹9,000/yr on annual', color: '#F24E1E' },
  { id: '3', name: 'AWS Infrastructure', price: '₹11,800', cycle: '/mo', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg', category: 'Cloud DevOps', savings: 'Idle EC2 instance flag', color: '#FF9900' },
  { id: '4', name: 'GitHub Enterprise', price: '₹21,000', cycle: '/yr', logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png', category: 'Development', savings: 'Annual tier active', color: '#38BDF8' },
  { id: '5', name: 'Netflix Premium 4K', price: '₹649', cycle: '/mo', logo: 'https://assets.stickpng.com/images/580b57fcd9996e24bc43c529.png', category: 'Streaming', savings: 'Usage optimal', color: '#E50914' },
  { id: '6', name: 'Midjourney Pro', price: '₹4,999', cycle: '/mo', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.png', category: 'Generative AI', savings: 'Trial ends in 3 days', color: '#10B981' },
  { id: '7', name: 'Spotify Family', price: '₹179', cycle: '/mo', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg', category: 'Music Streaming', savings: 'Household shared', color: '#1DB954' },
  { id: '8', name: 'Notion AI Workspace', price: '₹1,499', cycle: '/mo', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e9/Notion-logo.svg', category: 'Docs & Wikis', savings: 'Team plan active', color: '#38BDF8' },
  { id: '9', name: 'Vercel Pro Team', price: '₹1,650', cycle: '/mo', logo: 'https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png', category: 'Frontend Hosting', savings: 'Edge network tier', color: '#FFFFFF' },
  { id: '10', name: 'Disney+ Hotstar', price: '₹1,499', cycle: '/yr', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg', category: 'Entertainment', savings: 'Dormant subscription flag', color: '#113CCF' },
  { id: '11', name: 'Slack Business Pro', price: '₹999', cycle: '/mo', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg', category: 'Team Chat', savings: 'Active workspace', color: '#E01E5A' },
  { id: '12', name: 'Cursor AI Editor', price: '₹1,650', cycle: '/mo', logo: 'https://www.cursor.com/favicon.ico', category: 'AI Code Editor', savings: 'Pro tier active', color: '#38BDF8' },
];

export function RevolvingSubscriptionWheel() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // 60 FPS Orbit Loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.3) % 360);
    }, 16);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const count = REVOLVING_SUBS_INR.length;
  const radius = 340; // 3D cylinder radius in pixels

  // Step through one by one
  const handlePrev = () => {
    setIsPlaying(false);
    const nextIdx = (selectedIndex - 1 + count) % count;
    setSelectedIndex(nextIdx);
    const targetAngle = -(360 / count) * nextIdx;
    setRotationAngle(targetAngle);
  };

  const handleNext = () => {
    setIsPlaying(false);
    const nextIdx = (selectedIndex + 1) % count;
    setSelectedIndex(nextIdx);
    const targetAngle = -(360 / count) * nextIdx;
    setRotationAngle(targetAngle);
  };

  const activeSub = REVOLVING_SUBS_INR[selectedIndex];

  return (
    <div className="relative w-full max-w-6xl mx-auto min-h-[520px] flex flex-col items-center justify-center overflow-hidden py-6 select-none">
      
      {/* Ambient Deep Glow Core */}
      <div className="absolute w-[600px] h-[600px] bg-gradient-to-tr from-sky-500/15 via-blue-600/10 to-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* 3D Orbit Stage (Center Circle Removed) */}
      <div
        className="relative w-full h-[420px] flex items-center justify-center"
        style={{ perspective: '1200px' }}
        onMouseEnter={() => setIsPlaying(false)}
        onMouseLeave={() => setIsPlaying(true)}
      >
        
        {/* 3D Revolving Ring */}
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform ease-out duration-300"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(-6deg) rotateY(${rotationAngle}deg)`,
          }}
        >
          {REVOLVING_SUBS_INR.map((sub, index) => {
            const angle = (360 / count) * index;
            const currentItemAngle = (angle + rotationAngle) % 360;
            const rad = (currentItemAngle * Math.PI) / 180;
            const zOffset = Math.cos(rad); // 1 is front, -1 is back
            const opacity = Math.max(0.25, (zOffset + 1) / 2);
            const scale = 0.8 + ((zOffset + 1) / 2) * 0.35;
            const isSelected = index === selectedIndex;

            return (
              <div
                key={sub.id}
                onClick={() => {
                  setSelectedIndex(index);
                  setIsPlaying(false);
                }}
                className={`absolute top-1/2 left-1/2 -ml-28 -mt-20 w-56 h-36 rounded-2xl p-4 bg-zinc-950/95 border shadow-2xl backdrop-blur-xl flex flex-col justify-between transition-all cursor-pointer group ${
                  isSelected
                    ? 'border-sky-400 ring-2 ring-sky-400/50 shadow-glow'
                    : 'border-zinc-800/80 hover:border-sky-400/60'
                }`}
                style={{
                  transformStyle: 'preserve-3d',
                  // Counter-rotate Y so all card text faces forward!
                  transform: `rotateY(${angle}deg) translateZ(${radius}px) rotateY(${-angle - rotationAngle}deg) scale(${scale})`,
                  opacity: opacity,
                  zIndex: Math.round((zOffset + 1) * 100),
                }}
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <SubscriptionLogo src={sub.logo} name={sub.name} size={36} color={sub.color} />
                  <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    AI Monitored
                  </span>
                </div>

                {/* Bottom Details */}
                <div>
                  <div className="font-bold text-xs text-white truncate group-hover:text-sky-400 transition-colors">
                    {sub.name}
                  </div>
                  <div className="flex items-baseline space-x-1.5 mt-0.5">
                    <span className="font-mono font-extrabold text-sm text-white">{sub.price}</span>
                    <span className="text-[10px] text-zinc-400">{sub.cycle}</span>
                  </div>
                  <div className="text-[10px] text-zinc-500 truncate mt-0.5">{sub.category}</div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* One-by-One Controls & Active Card Inspection Bar in INR */}
      <div className="mt-4 px-6 py-4 rounded-2xl bg-zinc-950/90 border border-zinc-800 shadow-2xl backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-3xl z-30">
        
        {/* Step Controls (One by One) */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={handlePrev}
            className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-sky-400 transition-all"
            title="Previous Subscription"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-sky-400 hover:text-white transition-all flex items-center space-x-1.5"
            title={isPlaying ? 'Pause Auto Orbit' : 'Resume Auto Orbit'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Orbiting' : 'Paused'}</span>
          </button>

          <button
            onClick={handleNext}
            className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-sky-400 transition-all"
            title="Next Subscription"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Selected Subscription Telemetry */}
        <div className="flex items-center space-x-3 truncate">
          <div className="w-9 h-9 rounded-xl bg-black p-1.5 flex items-center justify-center border border-zinc-800 shrink-0">
            <img src={activeSub.logo} alt={activeSub.name} className="w-full h-full object-contain" />
          </div>
          <div className="truncate text-left">
            <div className="text-xs font-bold text-white truncate">{activeSub.name} ({activeSub.category})</div>
            <div className="text-[11px] text-emerald-400 font-semibold truncate">{activeSub.savings}</div>
          </div>
        </div>

        {/* Price & Step Index */}
        <div className="text-right shrink-0">
          <div className="font-mono font-extrabold text-sm text-white">{activeSub.price}{activeSub.cycle}</div>
          <div className="text-[10px] text-zinc-400 font-mono">{selectedIndex + 1} / {count}</div>
        </div>

      </div>

    </div>
  );
}
