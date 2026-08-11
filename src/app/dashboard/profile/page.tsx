'use client';

import { useState, useRef } from 'react';
import { useSubTrackStore } from '@/lib/store';
import { ThreeDCard } from '@/components/ui/three-d-card';
import { GamificationPanel } from '@/components/ui/gamification-panel';
import { ConfettiCannon } from '@/components/ui/confetti-cannon';
import { AnimeAvatarSvg, ANIME_CHARACTERS } from '@/components/ui/anime-avatars';
import { playSuccessChime, playUiClick } from '@/lib/audio-effects';
import {
  User, Camera, Palette, Bell, Globe, Shield, Save, Check,
  Zap, Mail, Phone, Building2, MapPin, Star, Crown,
  Sun, Moon, Laptop, Sparkles, Smile, Bot
} from 'lucide-react';

const AVATAR_COLORS = [
  { bg: 'from-sky-500 to-blue-600', name: 'Ocean Blue' },
  { bg: 'from-emerald-500 to-teal-600', name: 'Emerald' },
  { bg: 'from-violet-500 to-purple-600', name: 'Violet' },
  { bg: 'from-rose-500 to-pink-600', name: 'Rose' },
  { bg: 'from-amber-500 to-orange-600', name: 'Amber' },
  { bg: 'from-cyan-400 to-sky-500', name: 'Cyan' },
];

const ACCENT_COLORS = [
  { value: '#38BDF8', name: 'Sky Blue', tw: 'bg-sky-400' },
  { value: '#34D399', name: 'Emerald', tw: 'bg-emerald-400' },
  { value: '#A78BFA', name: 'Violet', tw: 'bg-violet-400' },
  { value: '#F472B6', name: 'Pink', tw: 'bg-pink-400' },
  { value: '#FBBF24', name: 'Amber', tw: 'bg-amber-400' },
  { value: '#FB923C', name: 'Orange', tw: 'bg-orange-400' },
];

export default function ProfilePage() {
  const { themeMode, setThemeMode, currency, setCurrency, stats, userProfile, updateProfile } = useSubTrackStore();

  // Profile state initialized from store
  const [displayName, setDisplayName] = useState(userProfile.displayName);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [company, setCompany] = useState(userProfile.company);
  const [location, setLocation] = useState(userProfile.location);
  const [bio, setBio] = useState(userProfile.bio);
  const [avatarType, setAvatarType] = useState<'initials' | 'anime'>(userProfile.avatarType);
  const [selectedAnimeId, setSelectedAnimeId] = useState(userProfile.selectedAnimeId);
  const [selectedAvatarIdx, setSelectedAvatarIdx] = useState(userProfile.selectedAvatarIdx);
  const [selectedAccent, setSelectedAccent] = useState(userProfile.selectedAccent);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyBrowser, setNotifyBrowser] = useState(true);
  const [notifyRenewal, setNotifyRenewal] = useState(true);
  const [notifySavings, setNotifySavings] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'appearance' | 'notifications' | 'security'>('profile');

  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleSave = () => {
    updateProfile({
      displayName,
      email,
      phone,
      company,
      location,
      bio,
      avatarType,
      selectedAnimeId,
      selectedAvatarIdx,
      selectedAccent,
    });
    playSuccessChime();
    setSaved(true);
    setConfetti(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const TABS = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ] as const;

  return (
    <div className="space-y-8 pb-12 select-none">
      <ConfettiCannon trigger={confetti} />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="heading-font text-3xl font-extrabold text-white flex items-center space-x-3">
            <Crown className="w-7 h-7 text-amber-400" />
            <span>My Profile</span>
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Customize your identity, appearance, and notification preferences.</p>
        </div>
        <button
          onClick={handleSave}
          className={`inline-flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold text-sm transition-all hover:scale-105 shadow-lg ${
            saved
              ? 'bg-emerald-500 text-white shadow-emerald-500/30'
              : 'bg-sky-400 text-black hover:bg-sky-300 shadow-sky-400/30'
          }`}
        >
          {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{saved ? 'Profile Saved!' : 'Save Profile'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column: Avatar Card + Gamification */}
        <div className="space-y-6">
          <ThreeDCard glowColor={selectedAccent}>
            <div className="p-6 space-y-5 text-center">
              {/* Avatar */}
              <div className="relative inline-block group">
                {avatarType === 'anime' ? (
                  <div
                    className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl mx-auto flex items-center justify-center transition-transform hover:scale-105"
                    style={{ boxShadow: `0 0 30px ${selectedAccent}60` }}
                  >
                    <AnimeAvatarSvg characterId={selectedAnimeId} size={96} />
                  </div>
                ) : (
                  <div
                    className={`w-24 h-24 rounded-3xl bg-gradient-to-tr ${AVATAR_COLORS[selectedAvatarIdx].bg} flex items-center justify-center text-white font-extrabold text-3xl heading-font shadow-xl mx-auto`}
                    style={{ boxShadow: `0 0 30px ${selectedAccent}50` }}
                  >
                    {initials}
                  </div>
                )}
                <button
                  onClick={() => { setActiveTab('appearance'); playUiClick(); }}
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                  title="Change Avatar Style"
                >
                  <Camera className="w-4 h-4 text-sky-400" />
                </button>
              </div>

              <div>
                <div className="heading-font text-xl font-bold text-white">{displayName}</div>
                <div className="text-xs text-zinc-400">{email}</div>
                {company && <div className="text-xs text-sky-400 font-semibold mt-1">{company}</div>}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800">
                <div className="text-center">
                  <div className="text-lg font-extrabold font-mono text-white">{stats.activeCount}</div>
                  <div className="text-[10px] text-zinc-400">Subs</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-extrabold font-mono text-emerald-400">{stats.healthScore}</div>
                  <div className="text-[10px] text-zinc-400">Health</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-extrabold font-mono text-amber-400">
                    {Math.round(stats.monthlySavingsPotential * 12 / 1000)}K
                  </div>
                  <div className="text-[10px] text-zinc-400">Saved/yr</div>
                </div>
              </div>

              {/* Member Badge */}
              <div className="flex justify-center">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold">
                  <Star className="w-3 h-3" />
                  <span>Pro Member</span>
                </span>
              </div>
            </div>
          </ThreeDCard>

          {/* Gamification Panel */}
          <GamificationPanel onConfetti={() => { setConfetti(true); setTimeout(() => setConfetti(false), 4000); }} />
        </div>

        {/* Right: Tabs + Settings */}
        <div className="lg:col-span-2 space-y-6">

          {/* Tab Navigation */}
          <div className="flex p-1 rounded-2xl bg-zinc-950 border border-zinc-800">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); playUiClick(); }}
                  className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-sky-400 text-black shadow-md'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab: Profile */}
          {activeTab === 'profile' && (
            <ThreeDCard glowColor="#38BDF8">
              <div className="p-6 space-y-5">
                <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                  <User className="w-5 h-5 text-sky-400" />
                  <span>Personal Information</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      <Mail className="w-3 h-3 inline mr-1" />Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      <Phone className="w-3 h-3 inline mr-1" />Phone
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      <Building2 className="w-3 h-3 inline mr-1" />Company
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      <MapPin className="w-3 h-3 inline mr-1" />Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      <Globe className="w-3 h-3 inline mr-1" />Preferred Currency
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                    >
                      <option value="INR">₹ INR — Indian Rupee</option>
                      <option value="USD">$ USD — US Dollar</option>
                      <option value="EUR">€ EUR — Euro</option>
                      <option value="GBP">£ GBP — British Pound</option>
                      <option value="JPY">¥ JPY — Japanese Yen</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">Bio</label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all resize-none"
                  />
                </div>
              </div>
            </ThreeDCard>
          )}

          {/* Tab: Appearance */}
          {activeTab === 'appearance' && (
            <div className="space-y-5">
              {/* Anime Character Avatars Selector */}
              <ThreeDCard glowColor="#EC4899">
                <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-pink-400" />
                      <span>Anime Character Avatars</span>
                    </h3>

                    {/* Mode Toggle: Anime vs Minimal Initials */}
                    <div className="flex p-1 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-bold">
                      <button
                        onClick={() => { setAvatarType('anime'); playUiClick(); }}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          avatarType === 'anime' ? 'bg-pink-500 text-white shadow-md' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Anime
                      </button>
                      <button
                        onClick={() => { setAvatarType('initials'); playUiClick(); }}
                        className={`px-3 py-1.5 rounded-lg transition-all ${
                          avatarType === 'initials' ? 'bg-sky-400 text-black shadow-md' : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        Initials
                      </button>
                    </div>
                  </div>

                  {avatarType === 'anime' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {ANIME_CHARACTERS.map((char) => {
                        const isSelected = selectedAnimeId === char.id;
                        return (
                          <div
                            key={char.id}
                            onClick={() => { setSelectedAnimeId(char.id); playUiClick(); }}
                            className={`p-3 rounded-2xl bg-zinc-950 border transition-all duration-200 cursor-pointer flex flex-col items-center text-center space-y-2 group hover:scale-105 ${
                              isSelected
                                ? 'border-pink-500 ring-2 ring-pink-500/50 shadow-glow'
                                : 'border-zinc-800 hover:border-zinc-700'
                            }`}
                          >
                            <div className="relative">
                              <AnimeAvatarSvg characterId={char.id} size={64} />
                              {isSelected && (
                                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-pink-500 flex items-center justify-center shadow-md">
                                  <Check className="w-3 h-3 text-white" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white group-hover:text-pink-400 transition-colors">{char.name}</div>
                              <div className="text-[10px] text-zinc-400">{char.title}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-zinc-400">Minimal initials mode selected. Using custom background gradient below.</p>
                  )}
                </div>
              </ThreeDCard>

              <ThreeDCard glowColor="#A78BFA">
                <div className="p-6 space-y-5">
                  <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                    <Palette className="w-5 h-5 text-violet-400" />
                    <span>Avatar Color (Initials Mode)</span>
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {AVATAR_COLORS.map((color, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setSelectedAvatarIdx(idx); setAvatarType('initials'); playUiClick(); }}
                        className={`relative h-14 rounded-2xl bg-gradient-to-tr ${color.bg} transition-all hover:scale-110 ${
                          avatarType === 'initials' && selectedAvatarIdx === idx ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-105' : ''
                        }`}
                        title={color.name}
                      >
                        {avatarType === 'initials' && selectedAvatarIdx === idx && (
                          <Check className="w-4 h-4 text-white absolute inset-0 m-auto" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </ThreeDCard>

              <ThreeDCard glowColor="#38BDF8">
                <div className="p-6 space-y-5">
                  <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-sky-400" />
                    <span>Accent Color</span>
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {ACCENT_COLORS.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => { setSelectedAccent(color.value); playUiClick(); }}
                        className={`h-12 rounded-2xl ${color.tw} transition-all hover:scale-110 ${
                          selectedAccent === color.value ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-105' : ''
                        }`}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              </ThreeDCard>

              <ThreeDCard glowColor="#FBBF24">
                <div className="p-6 space-y-4">
                  <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                    <Sun className="w-5 h-5 text-amber-400" />
                    <span>Theme Mode</span>
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {([
                      { mode: 'dark', icon: Moon, label: 'Dark', color: 'text-sky-400' },
                      { mode: 'light', icon: Sun, label: 'Light', color: 'text-amber-400' },
                      { mode: 'system', icon: Laptop, label: 'System', color: 'text-emerald-400' },
                    ] as const).map(({ mode, icon: Icon, label, color }) => (
                      <button
                        key={mode}
                        onClick={() => { setThemeMode(mode); playUiClick(); }}
                        className={`flex flex-col items-center justify-center space-y-2 py-5 rounded-2xl border transition-all hover:scale-105 ${
                          themeMode === mode
                            ? 'bg-zinc-900 border-sky-500 shadow-md shadow-sky-500/10'
                            : 'bg-zinc-950 border-zinc-800 hover:border-zinc-600'
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${themeMode === mode ? color : 'text-zinc-500'}`} />
                        <span className={`text-xs font-bold ${themeMode === mode ? 'text-white' : 'text-zinc-500'}`}>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </ThreeDCard>
            </div>
          )}

          {/* Tab: Notifications */}
          {activeTab === 'notifications' && (
            <ThreeDCard glowColor="#34D399">
              <div className="p-6 space-y-5">
                <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                  <Bell className="w-5 h-5 text-emerald-400" />
                  <span>Notification Preferences</span>
                </h3>

                <div className="space-y-3">
                  {[
                    { id: 'email', label: 'Email Notifications', desc: 'Renewal reminders sent to your inbox', value: notifyEmail, setter: setNotifyEmail, icon: '📧' },
                    { id: 'browser', label: 'Browser Push Alerts', desc: 'Native OS desktop push notifications', value: notifyBrowser, setter: setNotifyBrowser, icon: '🔔' },
                    { id: 'renewal', label: 'Renewal Warnings', desc: 'Alert me 3, 7, 15 days before renewal', value: notifyRenewal, setter: setNotifyRenewal, icon: '⏰' },
                    { id: 'savings', label: 'AI Savings Alerts', desc: 'Notify when new optimization is found', value: notifySavings, setter: setNotifySavings, icon: '💰' },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <div className="text-sm font-bold text-white">{item.label}</div>
                          <div className="text-xs text-zinc-400">{item.desc}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => { item.setter(!item.value); playUiClick(); }}
                        className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                          item.value ? 'bg-sky-400' : 'bg-zinc-700'
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                            item.value ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </ThreeDCard>
          )}

          {/* Tab: Security */}
          {activeTab === 'security' && (
            <div className="space-y-5">
              <ThreeDCard glowColor="#F472B6">
                <div className="p-6 space-y-5">
                  <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-pink-400" />
                    <span>Password & Security</span>
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">Current Password</label>
                      <input type="password" placeholder="••••••••••••" className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">New Password</label>
                      <input type="password" placeholder="••••••••••••" className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">Confirm New Password</label>
                      <input type="password" placeholder="••••••••••••" className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all" />
                    </div>
                    <button className="w-full py-2.5 rounded-xl bg-pink-500/20 border border-pink-500/30 text-pink-400 font-bold text-sm hover:bg-pink-500/30 transition-all hover:scale-[1.01]">
                      Update Password
                    </button>
                  </div>
                </div>
              </ThreeDCard>

              <ThreeDCard glowColor="#F59E0B">
                <div className="p-6 space-y-4">
                  <h3 className="heading-font text-lg font-bold text-white flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-amber-400" />
                    <span>Two-Factor Authentication</span>
                  </h3>
                  <p className="text-sm text-zinc-400">Add an extra layer of protection. Once enabled, a code from your authenticator app will be required to sign in.</p>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
                    <div>
                      <div className="text-sm font-bold text-white">Authenticator App (TOTP)</div>
                      <div className="text-xs text-zinc-400">Use Google Authenticator or similar</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 text-xs font-bold">Not Set Up</span>
                  </div>
                  <button className="w-full py-2.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 font-bold text-sm hover:bg-amber-500/30 transition-all hover:scale-[1.01]">
                    Enable 2FA
                  </button>
                </div>
              </ThreeDCard>

              <ThreeDCard glowColor="#EF4444">
                <div className="p-6 space-y-3">
                  <h3 className="heading-font text-base font-bold text-red-400 flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Danger Zone</span>
                  </h3>
                  <p className="text-xs text-zinc-400">These actions are irreversible. Proceed with caution.</p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button className="flex-1 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-bold text-xs hover:bg-red-500/20 transition-all">
                      Delete All Data
                    </button>
                    <button className="flex-1 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-bold text-xs hover:bg-red-500/20 transition-all">
                      Close Account
                    </button>
                  </div>
                </div>
              </ThreeDCard>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
