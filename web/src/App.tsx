import React, { useEffect, useState } from 'react';
import { BackupModal } from './components/BackupModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { Navbar } from './components/Navbar';
import { AppProvider, useApp } from './context/AppContext';
import { CommunitySpace } from './spaces/CommunitySpace';
import { HomeSpace } from './spaces/HomeSpace';
import { LearnSpace } from './spaces/LearnSpace';
import { PlanFocusSpace } from './spaces/PlanFocusSpace';
import { PlayCompeteSpace } from './spaces/PlayCompeteSpace';
import { ResourcesSpace } from './spaces/ResourcesSpace';

const AppShell: React.FC = () => {
  const { space, navigate } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setBackupOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBackup={() => setBackupOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4">
        {space === 'home' && <HomeSpace />}
        {space === 'learn' && <LearnSpace />}
        {space === 'plan-focus' && <PlanFocusSpace />}
        {space === 'play-compete' && <PlayCompeteSpace />}
        {space === 'resources' && <ResourcesSpace />}
        {space === 'community' && <CommunitySpace />}
      </main>

      <footer className="border-t border-slate-800/80 py-8 px-4 no-print bg-[#050a18]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <span className="font-bold text-white">
              Padho<span className="text-[#b5ff1a]">Free</span>
            </span>{' '}
            · Kal se nahi. Aaj se. 100% Free &amp; Local-First JEE Main + Advanced Prep OS.
          </div>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => navigate('learn', 'cbt')} className="hover:text-white cursor-pointer">
              CBT Simulator
            </button>
            <button onClick={() => navigate('learn', 'unique-pyqs')} className="hover:text-white cursor-pointer">
              Unique PYQs
            </button>
            <button onClick={() => navigate('learn', 'ncert')} className="hover:text-white cursor-pointer">
              NCERT X-Ray
            </button>
            <button onClick={() => navigate('resources', 'oneshot-planner')} className="hover:text-white cursor-pointer">
              One-Shot Planner
            </button>
            <button onClick={() => navigate('community', 'josaa')} className="hover:text-white cursor-pointer">
              JoSAA Cut-offs
            </button>
          </div>
        </div>
      </footer>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
