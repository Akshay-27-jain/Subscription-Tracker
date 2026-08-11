'use client';

import React, { useState } from 'react';
import { Box } from 'lucide-react';

interface SubscriptionLogoProps {
  src?: string;
  name: string;
  className?: string;
  size?: number;
  color?: string;
}

export function SubscriptionLogo({ src, name, className = '', size = 36, color = '#38BDF8' }: SubscriptionLogoProps) {
  const [error, setError] = useState(false);

  const initials = name
    ? name
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .split(' ')
        .filter(Boolean)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'SUB';

  if (!src || error) {
    return (
      <div
        className={`rounded-xl flex items-center justify-center font-bold text-white shadow-md border border-zinc-700/60 shrink-0 ${className}`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          fontSize: `${Math.max(10, size * 0.38)}px`,
          background: `linear-gradient(135deg, ${color}30, #09090b)`,
          boxShadow: `0 0 12px ${color}20`,
        }}
      >
        <span className="font-mono tracking-tight font-extrabold" style={{ color: color }}>
          {initials || 'S'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl bg-zinc-950 p-1 border border-zinc-800 shrink-0 flex items-center justify-center overflow-hidden ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <img
        src={src}
        alt={name}
        onError={() => setError(true)}
        className="w-full h-full object-contain transition-transform hover:scale-110"
      />
    </div>
  );
}
