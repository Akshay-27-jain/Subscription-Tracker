'use client';

// Custom SubSphere Logo Mark — a futuristic 3D sphere with orbital rings & Money Flow nodes
interface LogoMarkProps {
  size?: number;
  className?: string;
}

export function LogoMark({ size = 40, className = '' }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="sphereGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="orbGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#818CF8" stopOpacity="0.2" />
        </linearGradient>
        <filter id="sphereGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Dark Outer Container */}
      <rect width="40" height="40" rx="10" fill="#030712" />
      <rect width="40" height="40" rx="10" fill="none" stroke="url(#sphereGrad)" strokeWidth="1.5" strokeOpacity="0.5" />

      {/* 3D Sphere Core */}
      <circle cx="20" cy="20" r="11" fill="url(#orbGlow)" />
      
      {/* 3D Orbital Rings */}
      <ellipse cx="20" cy="20" rx="14" ry="5" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" transform="rotate(-25 20 20)" opacity="0.9" />
      <ellipse cx="20" cy="20" rx="14" ry="5" fill="none" stroke="#10B981" strokeWidth="1.5" transform="rotate(35 20 20)" opacity="0.8" />
      
      {/* Central Node */}
      <circle cx="20" cy="20" r="4" fill="url(#sphereGrad)" filter="url(#sphereGlow)" />
      <circle cx="20" cy="20" r="1.5" fill="#FFFFFF" />

      {/* Satellite Orbital Nodes */}
      <circle cx="9" cy="15" r="1.8" fill="#38BDF8" filter="url(#sphereGlow)" />
      <circle cx="31" cy="25" r="1.8" fill="#10B981" filter="url(#sphereGlow)" />
      <circle cx="28" cy="11" r="1.5" fill="#818CF8" />
    </svg>
  );
}

// SubSphere Wordmark with logo
export function SubSphereWordmark({ size = 'md', showTagline = false }: { size?: 'sm' | 'md' | 'lg'; showTagline?: boolean }) {
  const sizes = {
    sm: { logo: 28, text: 'text-base', tag: 'text-[9px]' },
    md: { logo: 36, text: 'text-xl', tag: 'text-[10px]' },
    lg: { logo: 48, text: 'text-2xl', tag: 'text-xs' },
  };

  const s = sizes[size];

  return (
    <div className="flex items-center space-x-3 select-none">
      <LogoMark size={s.logo} />
      <div>
        <span className={`heading-font ${s.text} font-extrabold text-white tracking-tight flex items-center gap-1.5`}>
          Sub<span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">Sphere</span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">OS</span>
        </span>
        {showTagline && (
          <span className={`block ${s.tag} text-zinc-400 uppercase tracking-widest font-semibold -mt-0.5`}>
            See where your money goes
          </span>
        )}
      </div>
    </div>
  );
}

// Alias for backwards compatibility
export const SubTrackWordmark = SubSphereWordmark;

