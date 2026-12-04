import React from 'react';
import {
  BookOpen,
  CalendarCheck2,
  Compass,
  Download,
  Flame,
  Gamepad2,
  Home,
  Search,
  Sparkles,
  Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SpaceId } from '../types/jee';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenBackup: () => void;
}

const NAV_ITEMS: { id: SpaceId; en: string; hi: string; icon: React.ReactNode }[] = [
  { id: 'home', en: 'Home', hi: 'होम', icon: <Home className="w-4 h-4" /> },
  { id: 'learn', en: 'Learn', hi: 'पढ़ाई', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'plan-focus', en: 'Plan & Focus', hi: 'प्लान व फोकस', icon: <CalendarCheck2 className="w-4 h-4" /> },
  { id: 'play-compete', en: 'Play & Compete', hi: 'माइंड एरीना', icon: <Gamepad2 className="w-4 h-4" /> },
  { id: 'resources', en: 'Free Resources', hi: 'फ्री संसाधन', icon: <Compass className="w-4 h-4" /> },
  { id: 'community', en: 'Community', hi: 'कम्युनिटी', icon: <Users className="w-4 h-4" /> }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, onOpenBackup }) => {
  const { space, navigate, language, toggleLanguage, state, sixAxisRatings } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060d1f]/90 backdrop-blur-md no-print">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
        {/* Brand */}
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-[#b5ff1a] text-[#060d1f] flex items-center justify-center font-extrabold text-lg shadow-sm group-hover:scale-105 transition-transform">
            P
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-tight text-white text-lg leading-none">
                Padho<span className="text-[#b5ff1a]">Free</span>
              </span>
              <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#b5ff1a]/15 text-[#b5ff1a] border border-[#b5ff1a]/30">
                ₹0 Forever
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-none mt-0.5">
              {language === 'hi' ? 'जेईई मेन व एडवांस्ड · 100% फ्री' : 'JEE Main & Adv · Open Prep OS'}
            </p>
          </div>
        </button>

        {/* Space Tabs */}
        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary Spaces">
          {NAV_ITEMS.map((item) => {
            const active = space === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#b5ff1a]/15 text-[#b5ff1a] border border-[#b5ff1a]/35'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                {item.icon}
                <span>{language === 'hi' ? item.hi : item.en}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono whitespace-nowrap"
            title="Season XP & Overall 6-Axis Rating"
          >
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>{state.seasonXp} XP</span>
            <span className="text-slate-500">·</span>
            <span>{sixAxisRatings.overall}</span>
          </div>

          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/80 text-slate-300 hover:text-white hover:border-slate-500 text-xs cursor-pointer"
            title="Search chapters, formulas, PYQs (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden md:inline text-[10px] font-mono px-1 py-0.5 rounded bg-slate-800 text-slate-400">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-xs font-mono font-semibold text-slate-200 hover:border-[#b5ff1a]/50 whitespace-nowrap cursor-pointer"
            title="Toggle English / Hindi navigation"
          >
            {language === 'en' ? 'EN / हिं' : 'हिं / EN'}
          </button>

          <button
            onClick={onOpenBackup}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-[#b5ff1a] hover:border-[#b5ff1a]/40 cursor-pointer"
            title="Local Data Backup & Export (No Login Required)"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile horizontal nav */}
      <div className="lg:hidden border-t border-slate-800/70 px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
        {NAV_ITEMS.map((item) => {
          const active = space === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#b5ff1a]/15 text-[#b5ff1a] border border-[#b5ff1a]/35'
                  : 'text-slate-300 bg-slate-900/50 border border-slate-800'
              }`}
            >
              {item.icon}
              <span>{language === 'hi' ? item.hi : item.en}</span>
            </button>
          );
        })}
        <span className="ml-auto shrink-0 inline-flex items-center gap-1 text-[11px] font-mono text-[#b5ff1a]">
          <Sparkles className="w-3 h-3" /> All Pro Unlocked
        </span>
      </div>
    </header>
  );
};
