'use client';

import React from 'react';

export interface AnimeCharacter {
  id: string;
  name: string;
  title: string;
  themeColor: string;
  bgGradient: string;
}

export const ANIME_CHARACTERS: AnimeCharacter[] = [
  {
    id: 'cyber-samurai',
    name: 'Ren (Cyber Samurai)',
    title: 'Code Blade',
    themeColor: '#38BDF8',
    bgGradient: 'from-sky-900 via-slate-900 to-blue-950',
  },
  {
    id: 'neon-mage',
    name: 'Kira (Neon Mage)',
    title: 'SaaS Sorcerer',
    themeColor: '#A78BFA',
    bgGradient: 'from-purple-950 via-slate-900 to-indigo-950',
  },
  {
    id: 'mecha-pilot',
    name: 'Aiden (Mecha Pilot)',
    title: 'Vanguard Ace',
    themeColor: '#34D399',
    bgGradient: 'from-emerald-950 via-slate-900 to-teal-950',
  },
  {
    id: 'shadow-shinobi',
    name: 'Kage (Shadow Ninja)',
    title: 'Budget Slayer',
    themeColor: '#F43F5E',
    bgGradient: 'from-rose-950 via-slate-900 to-red-950',
  },
  {
    id: 'astral-alchemist',
    name: 'Lumina (Astral Starlight)',
    title: 'Vault Guardian',
    themeColor: '#FBBF24',
    bgGradient: 'from-amber-950 via-slate-900 to-yellow-950',
  },
  {
    id: 'vapor-hacker',
    name: 'Zero (Vapor Hacker)',
    title: 'Cyber Auditor',
    themeColor: '#EC4899',
    bgGradient: 'from-fuchsia-950 via-slate-900 to-pink-950',
  },
];

export function AnimeAvatarSvg({ characterId, size = 96 }: { characterId: string; size?: number }) {
  switch (characterId) {
    case 'cyber-samurai':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="url(#bg-samurai)" stroke="#38BDF8" strokeWidth="2" />
          <defs>
            <linearGradient id="bg-samurai" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#0369A1" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="hair-samurai" x1="0" y1="0" x2="0" y2="100">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* Background aura glow */}
          <circle cx="50" cy="50" r="38" fill="#38BDF8" opacity="0.15" />

          {/* Hair back spikes */}
          <path d="M22 45L12 30L30 38L25 18L42 32L48 10L58 32L72 18L68 38L86 30L76 45Z" fill="url(#hair-samurai)" />

          {/* Body/Shoulders armor */}
          <path d="M20 90C20 72 32 64 50 64C68 64 80 72 80 90Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M36 64L50 78L64 64" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />

          {/* Face */}
          <path d="M32 40C32 54 40 62 50 62C60 62 68 54 68 40H32Z" fill="#FDE68A" />

          {/* Cyber Visor */}
          <path d="M28 38C28 35 34 33 50 33C66 33 72 35 72 38C72 43 66 45 50 45C34 45 28 43 28 38Z" fill="#0284C7" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M34 38H66" stroke="#E0F2FE" strokeWidth="2" strokeLinecap="round" />
          <circle cx="42" cy="38" r="1.5" fill="#FFFFFF" />
          <circle cx="58" cy="38" r="1.5" fill="#FFFFFF" />

          {/* Front bangs */}
          <path d="M30 34L40 44L48 30L56 46L66 32L62 42L72 34L64 26H34Z" fill="url(#hair-samurai)" />

          {/* Facial mark */}
          <path d="M50 50V56" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'neon-mage':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="url(#bg-mage)" stroke="#A78BFA" strokeWidth="2" />
          <defs>
            <linearGradient id="bg-mage" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#4C1D95" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
            <linearGradient id="hair-mage" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>

          {/* Magic Halo */}
          <ellipse cx="50" cy="22" rx="26" ry="6" stroke="#C084FC" strokeWidth="2" fill="none" strokeDasharray="4 2" />
          <ellipse cx="50" cy="22" rx="20" ry="4" stroke="#F472B6" strokeWidth="1" fill="none" />

          {/* Long Hair Back */}
          <path d="M20 40C16 60 22 85 28 92H72C78 85 84 60 80 40Z" fill="url(#hair-mage)" />

          {/* Robe/Outfit */}
          <path d="M22 90C22 74 34 66 50 66C66 66 78 74 78 90Z" fill="#1E1B4B" stroke="#A78BFA" strokeWidth="1.5" />
          <circle cx="50" cy="74" r="4" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1" />

          {/* Face */}
          <path d="M33 38C33 54 40 62 50 62C60 62 67 54 67 38H33Z" fill="#FEF08A" />

          {/* Glowing Eyes */}
          <ellipse cx="42" cy="46" rx="4" ry="5" fill="#C084FC" />
          <circle cx="42" cy="46" r="1.5" fill="#FFFFFF" />
          <ellipse cx="58" cy="46" rx="4" ry="5" fill="#C084FC" />
          <circle cx="58" cy="46" r="1.5" fill="#FFFFFF" />

          {/* Forehead Rune Seal */}
          <polygon points="50,30 52,34 56,34 53,37 54,41 50,38 46,41 47,37 44,34 48,34" fill="#F472B6" />

          {/* Front Bangs */}
          <path d="M30 38C35 25 45 28 50 36C55 28 65 25 70 38C65 42 62 34 50 42C38 34 35 42 30 38Z" fill="url(#hair-mage)" />
        </svg>
      );

    case 'mecha-pilot':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="url(#bg-pilot)" stroke="#34D399" strokeWidth="2" />
          <defs>
            <linearGradient id="bg-pilot" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#064E3B" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="hair-pilot" x1="0" y1="0" x2="0" y2="100">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>

          {/* Pilot Headset Band */}
          <path d="M22 42C22 24 34 16 50 16C66 16 78 24 78 42" stroke="#34D399" strokeWidth="4" fill="none" />
          <rect x="18" y="38" width="10" height="16" rx="3" fill="#064E3B" stroke="#34D399" strokeWidth="1.5" />
          <rect x="72" y="38" width="10" height="16" rx="3" fill="#064E3B" stroke="#34D399" strokeWidth="1.5" />

          {/* Hair */}
          <path d="M26 38L20 22L36 28L38 12L52 26L64 12L66 28L80 22L74 38Z" fill="url(#hair-pilot)" />

          {/* Flight Suit */}
          <path d="M20 90C20 72 32 64 50 64C68 64 80 72 80 90Z" fill="#022C22" stroke="#34D399" strokeWidth="1.5" />
          <path d="M50 64V90" stroke="#34D399" strokeWidth="2" />

          {/* Face */}
          <path d="M33 38C33 54 40 62 50 62C60 62 67 54 67 38H33Z" fill="#FDE68A" />

          {/* Goggles on Forehead */}
          <rect x="32" y="26" width="16" height="10" rx="3" fill="#10B981" stroke="#A7F3D0" strokeWidth="1" />
          <rect x="52" y="26" width="16" height="10" rx="3" fill="#10B981" stroke="#A7F3D0" strokeWidth="1" />
          <line x1="48" y1="31" x2="52" y2="31" stroke="#34D399" strokeWidth="2" />

          {/* Anime Eyes */}
          <ellipse cx="42" cy="46" rx="4" ry="5" fill="#064E3B" />
          <circle cx="43" cy="45" r="1.5" fill="#FFFFFF" />
          <ellipse cx="58" cy="46" rx="4" ry="5" fill="#064E3B" />
          <circle cx="59" cy="45" r="1.5" fill="#FFFFFF" />

          {/* Mic boom */}
          <path d="M24 48L36 54H42" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="43" cy="54" r="2" fill="#34D399" />
        </svg>
      );

    case 'shadow-shinobi':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="url(#bg-ninja)" stroke="#F43F5E" strokeWidth="2" />
          <defs>
            <linearGradient id="bg-ninja" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
            <linearGradient id="hair-ninja" x1="0" y1="0" x2="0" y2="100">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
          </defs>

          {/* Dark Hair Back */}
          <path d="M22 36L14 18L32 26L34 10L50 24L66 10L68 26L86 18L78 36Z" fill="url(#hair-ninja)" />

          {/* Ninja Cowl / Outfit */}
          <path d="M20 90C20 70 30 60 50 60C70 60 80 70 80 90Z" fill="#18181B" stroke="#F43F5E" strokeWidth="1.5" />

          {/* Face */}
          <path d="M33 34C33 54 40 62 50 62C60 62 67 54 67 34H33Z" fill="#FDE68A" />

          {/* Shinobi Lower Face Mask */}
          <path d="M30 46C30 58 40 64 50 64C60 64 70 58 70 46Z" fill="#18181B" stroke="#F43F5E" strokeWidth="1" />

          {/* Crimson Glowing Eyes */}
          <path d="M36 40L46 43L38 45Z" fill="#F43F5E" />
          <circle cx="41" cy="42" r="1.5" fill="#FFFFFF" />
          <path d="M64 40L54 43L62 45Z" fill="#F43F5E" />
          <circle cx="59" cy="42" r="1.5" fill="#FFFFFF" />

          {/* Headband with Metal Plate */}
          <rect x="28" y="28" width="44" height="10" fill="#27272A" stroke="#F43F5E" strokeWidth="1" />
          <circle cx="42" cy="33" r="1.5" fill="#F43F5E" />
          <circle cx="50" cy="33" r="1.5" fill="#F43F5E" />
          <circle cx="58" cy="33" r="1.5" fill="#F43F5E" />
        </svg>
      );

    case 'astral-alchemist':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="url(#bg-astral)" stroke="#FBBF24" strokeWidth="2" />
          <defs>
            <linearGradient id="bg-astral" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="hair-astral" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
          </defs>

          {/* Golden Starlight Hair */}
          <path d="M18 42C14 62 20 88 28 92H72C80 88 86 62 82 42Z" fill="url(#hair-astral)" />

          {/* Star Ornaments */}
          <polygon points="24,26 26,30 30,30 27,33 28,37 24,34 20,37 21,33 18,30 22,30" fill="#FBBF24" />
          <polygon points="76,26 78,30 82,30 79,33 80,37 76,34 72,37 73,33 70,30 74,30" fill="#FBBF24" />

          {/* Alchemist Coat */}
          <path d="M22 90C22 74 34 66 50 66C66 66 78 74 78 90Z" fill="#451A03" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M42 66L50 76L58 66" fill="#78350F" stroke="#FBBF24" strokeWidth="1" />

          {/* Face */}
          <path d="M33 38C33 54 40 62 50 62C60 62 67 54 67 38H33Z" fill="#FEF08A" />

          {/* Sparkly Golden Eyes */}
          <ellipse cx="42" cy="46" rx="4" ry="5" fill="#78350F" />
          <polygon points="42,43 43,45 45,45 43,46 44,48 42,47 40,48 41,46 39,45 41,45" fill="#FBBF24" />
          <ellipse cx="58" cy="46" rx="4" ry="5" fill="#78350F" />
          <polygon points="58,43 59,45 61,45 59,46 60,48 58,47 56,48 57,46 55,45 57,45" fill="#FBBF24" />

          {/* Front Bangs */}
          <path d="M28 36C34 22 46 26 50 34C54 26 66 22 72 36C66 40 62 32 50 40C38 32 34 40 28 36Z" fill="url(#hair-astral)" />
        </svg>
      );

    case 'vapor-hacker':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="url(#bg-hacker)" stroke="#EC4899" strokeWidth="2" />
          <defs>
            <linearGradient id="bg-hacker" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#831843" />
              <stop offset="100%" stopColor="#BE185D" />
            </linearGradient>
            <linearGradient id="hair-hacker" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>

          {/* Cyberpunk VR Goggles */}
          <rect x="24" y="34" width="52" height="18" rx="6" fill="#18181B" stroke="#EC4899" strokeWidth="2" />
          <line x1="28" y1="43" x2="72" y2="43" stroke="#06B6D4" strokeWidth="2" />
          <circle cx="36" cy="43" r="3" fill="#EC4899" />
          <circle cx="64" cy="43" r="3" fill="#06B6D4" />

          {/* Asymmetric Cyber Hair */}
          <path d="M20 34L10 16L32 24L36 8L54 22L68 6L72 24L90 14L80 34Z" fill="url(#hair-hacker)" />

          {/* Jacket */}
          <path d="M20 90C20 72 32 64 50 64C68 64 80 72 80 90Z" fill="#0F172A" stroke="#EC4899" strokeWidth="1.5" />
          <path d="M40 64L50 78L60 64" stroke="#06B6D4" strokeWidth="2" />

          {/* Lower Face */}
          <path d="M34 50C34 58 41 63 50 63C59 63 66 58 66 50H34Z" fill="#FDE68A" />

          {/* Cyber Tattoo mark */}
          <path d="M58 54H64V60" stroke="#EC4899" strokeWidth="1.5" fill="none" />
        </svg>
      );
  }
}
