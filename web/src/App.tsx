import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { AppProvider, useApp } from './context/AppContext';

const lazyNamed = <T extends Record<string, React.ComponentType<any>>>(
  load: () => Promise<T>,
  name: keyof T,
) => lazy(() => load().then((m) => ({ default: m[name] })));

const HomeSpace = lazyNamed(() => import('./spaces/HomeSpace'), 'HomeSpace');
const LearnSpace = lazyNamed(() => import('./spaces/LearnSpace'), 'LearnSpace');
const PlanFocusSpace = lazyNamed(() => import('./spaces/PlanFocusSpace'), 'PlanFocusSpace');
const PlayCompeteSpace = lazyNamed(() => import('./spaces/PlayCompeteSpace'), 'PlayCompeteSpace');
const ResourcesSpace = lazyNamed(() => import('./spaces/ResourcesSpace'), 'ResourcesSpace');
const CommunitySpace = lazyNamed(() => import('./spaces/CommunitySpace'), 'CommunitySpace');
const GlobalSearchModal = lazyNamed(() => import('./components/GlobalSearchModal'), 'GlobalSearchModal');
const BackupModal = lazyNamed(() => import('./components/BackupModal'), 'BackupModal');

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
        <Suspense fallback={<div className="py-24 text-center text-sm text-slate-500">Loading…</div>}>
        {space === 'home' && <HomeSpace />}
        {space === 'learn' && <LearnSpace />}
        {space === 'plan-focus' && <PlanFocusSpace />}
        {space === 'play-compete' && <PlayCompeteSpace />}
        {space === 'resources' && <ResourcesSpace />}
        {space === 'community' && <CommunitySpace />}
        </Suspense>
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

      <Suspense fallback={null}>
        {searchOpen && <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />}
        {backupOpen && <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />}
      </Suspense>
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
