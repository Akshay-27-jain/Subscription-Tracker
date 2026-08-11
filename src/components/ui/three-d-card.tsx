'use client';

import React, { useState, useRef } from 'react';
import { playUiClick } from '@/lib/audio-effects';

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  onClick?: () => void;
  enableSound?: boolean;
}

export function ThreeDCard({
  children,
  className = '',
  glowColor = '#38BDF8',
  onClick,
  enableSound = false,
}: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [lightX, setLightX] = useState(50);
  const [lightY, setLightY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const mouseY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setRotateX(-mouseY * 12);
    setRotateY(mouseX * 12);
    setLightX(((e.clientX - rect.left) / rect.width) * 100);
    setLightY(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (enableSound) playUiClick();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
    setLightX(50);
    setLightY(50);
  };

  const handleClick = () => {
    if (enableSound) playUiClick();
    onClick?.();
  };

  return (
    <div style={{ perspective: '1100px' }} className="w-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className={`relative rounded-3xl border overflow-hidden ${onClick ? 'cursor-pointer' : ''} ${className}`}
        style={{
          /* Solid visible background — zinc-900 instead of transparent */
          background: 'linear-gradient(145deg, #111113 0%, #0a0a0c 100%)',
          borderColor: isHovered ? `${glowColor}55` : '#27272a',
          transformStyle: 'preserve-3d',
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025) translateZ(14px)`
            : 'rotateX(0deg) rotateY(0deg) scale(1) translateZ(0px)',
          transition: isHovered
            ? 'transform 0.08s ease-out, box-shadow 0.15s ease-out, border-color 0.15s'
            : 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s ease-out, border-color 0.3s',
          boxShadow: isHovered
            ? `0 24px 48px -12px ${glowColor}35, 0 0 25px -5px ${glowColor}25, inset 0 1px 0 rgba(255,255,255,0.06)`
            : '0 4px 24px -6px rgba(0,0,0,0.4)',
        }}
      >
        {/* Top gradient glow bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
            opacity: isHovered ? 1 : 0.35,
            transition: 'opacity 0.2s',
          }}
        />

        {/* Specular cursor-following light */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${lightX}% ${lightY}%, ${glowColor}18 0%, ${glowColor}06 40%, transparent 70%)`,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.15s',
          }}
        />

        {/* Glass sheen */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 50%, rgba(0,0,0,0.03) 100%)',
          }}
        />

        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
