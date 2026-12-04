import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Gamepad2,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Unlock,
  Users,
  Zap
} from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { QUESTIONS, TEST_PAPERS } from '../data/questions';
import { useApp } from '../context/AppContext';
import type { PlannerStages, SpaceId } from '../types/jee';

export const HomeSpace: React.FC = () => {
  const {
    navigate,
    launchTest,
    state,
    togglePlannerStage,
    addFocusSession,
    incrementDailyPyq,
    recordArenaResult
  } = useApp();

  // Mini Focus Timer widget state ("Poke it")
  const [miniSec, setMiniSec] = useState(25 * 60);
  const [miniRunning, setMiniRunning] = useState(false);

  useEffect(() => {
    if (!miniRunning) return;
    const id = setInterval(() => {
      setMiniSec((prev) => {
        if (prev <= 1) {
          setMiniRunning(false);
          addFocusSession('Physics', 'Quick 25m Focus Block', 25);
          return 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [miniRunning, addFocusSession]);

  // Mini NTA Palette widget ("Poke it")
  const [paletteStates, setPaletteStates] = useState<number[]>(() =>
    Array.from({ length: 15 }, (_, i) => (i < 4 ? 2 : i === 4 ? 1 : 0))
  );
  const cyclePalette = (idx: number) => {
    setPaletteStates((prev) => prev.map((v, i) => (i === idx ? (v + 1) % 4 : v)));
  };

  // Mini Arena duel widget ("Poke it")
  const [miniDuelAns, setMiniDuelAns] = useState<string | null>(null);
  const handleMiniDuel = (choice: number) => {
    const correct = choice === 96;
    setMiniDuelAns(correct ? 'Correct! +14 Rating & +55 XP' : '96 is 12 × 8 — try full Mind Arena!');
    if (correct) recordArenaResult('Speed Math', 1, 1);
  };

  const rotChapter = CHAPTERS.find((c) => c.id === 'phy-rotation') ?? CHAPTERS[0];
  const rotProgress: PlannerStages = state.planner[rotChapter.id] ?? {
    theory: false,
    dpp: false,
    pyqs: false,
    rev1: false,
    rev2: false
  };

  const trifectaDone = [
    state.dailyTrifecta.pyqsSolvedToday >= 15,
    state.dailyTrifecta.focusMinutesToday >= 25,
    state.dailyTrifecta.arenaDuelsToday >= 1
  ];

  const [nowTs] = useState(() => Date.now());
  const daysUntilExam = Math.max(
    1,
    Math.ceil((new Date(state.examTargetDate).getTime() - nowTs) / (1000 * 60 * 60 * 24))
  );

  const SPACES: {
    id: SpaceId;
    num: string;
    title: string;
    desc: string;
    tools: string;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: 'learn',
      num: '01',
      title: 'Learn & Test Engine',
      desc: 'Authentic NTA/IIT CBT papers, Unique PYQ clustering, 2027 Predictor, NCERT X-Ray, Flashcards & Mistakes Journal.',
      tools: '7 unlocked tools',
      icon: <BookOpen className="w-5 h-5 text-[#b5ff1a]" />,
      accent: 'border-[#b5ff1a]/25'
    },
    {
      id: 'plan-focus',
      num: '02',
      title: 'Plan & Focus',
      desc: '5-stage Chapter Tracker (Theory→Rev2), Focus Timer, 7-day Backlog Rescue Planner & Season XP streaks.',
      tools: '5 unlocked tools',
      icon: <CalendarCheck2 className="w-5 h-5 text-sky-400" />,
      accent: 'border-sky-500/25'
    },
    {
      id: 'play-compete',
      num: '03',
      title: 'Play & Compete',
      desc: 'Mind Arena 60-second speed math & formula duels, 6-axis merit rating (zero pay-to-boost) & IQ accuracy tracker.',
      tools: '3 live modes',
      icon: <Gamepad2 className="w-5 h-5 text-amber-400" />,
      accent: 'border-amber-500/25'
    },
    {
      id: 'resources',
      num: '04',
      title: 'Free Resources',
      desc: 'Chapter Roadmap (One shot vs Full lectures), Interactive One-Shot Schedule Generator & Printable Formula Sheets.',
      tools: '4 open libraries',
      icon: <Compass className="w-5 h-5 text-emerald-400" />,
      accent: 'border-emerald-500/25'
    },
    {
      id: 'community',
      num: '05',
      title: 'Community & JoSAA',
      desc: 'Doubt feed, PDF notes sharing, peer study room & JoSAA IIT/NIT/IIIT rank-to-branch cut-off explorer.',
      tools: 'Open without login',
      icon: <Users className="w-5 h-5 text-purple-400" />,
      accent: 'border-purple-500/25'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="pt-8 md:pt-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#b5ff1a]/10 border border-[#b5ff1a]/30 text-[#b5ff1a] text-xs font-mono">
              <Unlock className="w-3.5 h-3.5" />
              <span>JEE Main &amp; Advanced · Every Pro Feature Unlocked · ₹0 Forever</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.06]">
              Ten tabs for JEE?
              <br />
              Close nine. <span className="text-[#b5ff1a]">Padho free.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Everything PadhoNa charges ₹299–₹5,999 for — Unique PYQ concept clustering, JEE Advanced papers,
              NCERT-to-PYQ X-Ray, 2027 Predictor, Test IQ analytics, One-Shot Planner, and Mind Arena —
              completely free, instant, and stored locally with zero login wall.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => launchTest(TEST_PAPERS[0].id)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-extrabold text-sm hover:brightness-105 transition lime-glow cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" /> Launch NTA Exam Screen
              </button>
              <button
                onClick={() => navigate('learn', 'unique-pyqs')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold text-sm hover:border-[#b5ff1a]/60 transition cursor-pointer"
              >
                Explore Unique PYQs <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('resources', 'oneshot-planner')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-amber-300 font-semibold text-sm hover:border-amber-400/50 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> One-Shot Schedule Maker
              </button>
            </div>

            {/* Key stats bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { val: `${CHAPTERS.length}`, lbl: 'Core High-ROI Chapters' },
                { val: `${QUESTIONS.length}`, lbl: 'Worked PYQs + Traps' },
                { val: `${TEST_PAPERS.length}`, lbl: 'CBT & Adv Papers' },
                { val: `${daysUntilExam}d`, lbl: `To ${state.targetExam}` }
              ].map((s) => (
                <div key={s.lbl} className="rounded-xl card-surface px-3.5 py-2.5">
                  <div className="text-xl font-extrabold font-mono text-[#b5ff1a]">{s.val}</div>
                  <div className="text-[11px] text-slate-400">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Hero Card: Aaj ki list */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl card-surface border border-slate-700/80 p-5 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                    Daily Trifecta · +300 XP
                  </p>
                  <h2 className="text-lg font-bold text-white">Aaj ki list? Dekhte jao.</h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#b5ff1a]/15 text-[#b5ff1a] font-mono text-xs font-bold">
                  {trifectaDone.filter(Boolean).length}/3 done
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className={`w-5 h-5 ${trifectaDone[0] ? 'text-[#b5ff1a]' : 'text-slate-600'}`}
                    />
                    <div>
                      <div className="text-sm font-semibold text-white">Solve 15 PYQs / Unique Concepts</div>
                      <div className="text-xs text-slate-400">
                        {state.dailyTrifecta.pyqsSolvedToday} / 15 logged today
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('learn', 'unique-pyqs')}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-800 text-[#b5ff1a] hover:bg-slate-700 cursor-pointer"
                  >
                    Solve →
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Clock
                      className={`w-5 h-5 ${trifectaDone[1] ? 'text-[#b5ff1a]' : 'text-slate-600'}`}
                    />
                    <div>
                      <div className="text-sm font-semibold text-white">25-min Focus Block</div>
                      <div className="text-xs text-slate-400">
                        {state.dailyTrifecta.focusMinutesToday} / 25 min focused today
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('plan-focus', 'focus')}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-800 text-sky-300 hover:bg-slate-700 cursor-pointer"
                  >
                    Timer →
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Zap
                      className={`w-5 h-5 ${trifectaDone[2] ? 'text-[#b5ff1a]' : 'text-slate-600'}`}
                    />
                    <div>
                      <div className="text-sm font-semibold text-white">1 Mind Arena Speed Duel</div>
                      <div className="text-xs text-slate-400">
                        Rating: {state.arenaRating} · {state.dailyTrifecta.arenaDuelsToday} played today
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate('play-compete')}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 hover:bg-slate-700 cursor-pointer"
                  >
                    Play →
                  </button>
                </div>
              </div>

              {/* Evidence callout */}
              <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">Why Mocks Beat Re-Reading</span>
                  <span className="text-slate-400 font-mono">Roediger &amp; Karpicke (2006)</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div>
                    <div className="flex justify-between text-[#b5ff1a] font-mono mb-0.5">
                      <span>Practised with tests</span>
                      <span>61% remembered</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-[#b5ff1a] w-[61%] rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 font-mono mb-0.5">
                      <span>Only re-read notes</span>
                      <span>40% remembered</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-slate-500 w-[40%] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Poke it. Every card below works." */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-amber-400">
              Live Interactive Widgets
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Poke it. Every card below works.
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Zero paywalls · State saves automatically
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Widget 1: Unique PYQs */}
          <div className="rounded-2xl card-surface p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#b5ff1a] uppercase">Unique PYQs (Free!)</span>
                <Layers className="w-4 h-4 text-[#b5ff1a]" />
              </div>
              <h3 className="text-lg font-bold text-white">72% of JEE PYQs repeat concepts</h3>
              <p className="text-xs text-slate-400">
                Folded 2021–2026 repeats into single concept clusters so you master ideas 3× faster.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[2021, 2023, 2024, 2025, 2026].map((yr) => (
                  <span
                    key={yr}
                    className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-slate-900 border border-slate-700 text-slate-300"
                  >
                    {yr}
                  </span>
                ))}
                <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-[#b5ff1a]/15 text-[#b5ff1a] border border-[#b5ff1a]/40">
                  → 1 Concept
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                incrementDailyPyq(1);
                navigate('learn', 'unique-pyqs');
              }}
              className="w-full py-2 rounded-xl bg-[#b5ff1a]/15 text-[#b5ff1a] border border-[#b5ff1a]/30 text-xs font-bold hover:bg-[#b5ff1a]/25 cursor-pointer"
            >
              Solve Unique PYQs →
            </button>
          </div>

          {/* Widget 2: Focus Mode */}
          <div className="rounded-2xl card-surface p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-sky-400 uppercase">Focus Mode</span>
                <Clock className="w-4 h-4 text-sky-400" />
              </div>
              <h3 className="text-lg font-bold text-white">25:00 Deep-Work Block</h3>
              <div className="text-4xl font-extrabold font-mono text-white tracking-tight py-1">
                {String(Math.floor(miniSec / 60)).padStart(2, '0')}:{String(miniSec % 60).padStart(2, '0')}
              </div>
              <p className="text-xs text-slate-400">Logs minutes straight to your Daily Trifecta &amp; XP.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setMiniRunning((r) => !r)}
                className="flex-1 py-2 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/40 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-sky-500/30 cursor-pointer"
              >
                {miniRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {miniRunning ? 'Pause' : 'Start Timer'}
              </button>
              <button
                onClick={() => navigate('plan-focus', 'focus')}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Full
              </button>
            </div>
          </div>

          {/* Widget 3: Mind Arena */}
          <div className="rounded-2xl card-surface p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-400 uppercase">Mind Arena</span>
                <Gamepad2 className="w-4 h-4 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Quick Calculation Duel: 12 × 8 = ?</h3>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[96, 104, 87].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleMiniDuel(opt)}
                    className="py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm font-mono font-bold text-white hover:border-amber-400 cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {miniDuelAns && <p className="text-xs font-mono text-[#b5ff1a] pt-1">{miniDuelAns}</p>}
            </div>
            <button
              onClick={() => navigate('play-compete')}
              className="w-full py-2 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/25 cursor-pointer"
            >
              Enter 60s Arena →
            </button>
          </div>

          {/* Widget 4: Interactive NTA Question Palette */}
          <div className="rounded-2xl card-surface p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#b5ff1a] uppercase">NTA CBT Palette</span>
                <BarChart3 className="w-4 h-4 text-[#b5ff1a]" />
              </div>
              <h3 className="text-lg font-bold text-white">Click numbers to cycle status</h3>
              <div className="grid grid-cols-5 gap-1.5 pt-1">
                {paletteStates.map((st, idx) => {
                  const cls =
                    st === 0
                      ? 'bg-slate-900 border-slate-700 text-slate-300'
                      : st === 1
                      ? 'bg-rose-500/25 border-rose-500 text-rose-200'
                      : st === 2
                      ? 'bg-emerald-500/25 border-emerald-500 text-emerald-200'
                      : 'bg-purple-500/25 border-purple-400 text-purple-200';
                  return (
                    <button
                      key={idx}
                      onClick={() => cyclePalette(idx)}
                      className={`h-8 rounded-lg border text-xs font-mono font-bold cursor-pointer ${cls}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
            <button
              onClick={() => launchTest(TEST_PAPERS[0].id)}
              className="w-full py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white hover:border-[#b5ff1a] cursor-pointer"
            >
              Open Real Exam Screen →
            </button>
          </div>

          {/* Widget 5: Planner Maker (Rotational Motion) */}
          <div className="rounded-2xl card-surface p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 uppercase">Planner Maker</span>
                <Target className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white">{rotChapter.name}</h3>
              <p className="text-xs text-slate-400">Toggle 5 mastery stages (+25 XP each):</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(
                  [
                    ['theory', 'Theory'],
                    ['dpp', 'DPP'],
                    ['pyqs', 'PYQs'],
                    ['rev1', 'Rev 1'],
                    ['rev2', 'Rev 2']
                  ] as [keyof PlannerStages, string][]
                ).map(([k, label]) => (
                  <button
                    key={k}
                    onClick={() => togglePlannerStage(rotChapter.id, k)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      rotProgress[k]
                        ? 'bg-[#b5ff1a] text-[#060d1f] border-[#b5ff1a]'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    {rotProgress[k] ? '✓ ' : ''}
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => navigate('plan-focus', 'planner')}
              className="w-full py-2 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-500/25 cursor-pointer"
            >
              Track All {CHAPTERS.length} Chapters →
            </button>
          </div>

          {/* Widget 6: Free vs Paid Summary */}
          <div className="rounded-2xl card-surface p-5 flex flex-col justify-between space-y-4 border-[#b5ff1a]/30">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#b5ff1a] uppercase">₹0 Forever Guarantee</span>
                <ShieldCheck className="w-4 h-4 text-[#b5ff1a]" />
              </div>
              <h3 className="text-lg font-bold text-white">Zero Paywalls Unlocked</h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li className="flex justify-between">
                  <span>Unique PYQs + NCERT X-Ray</span>
                  <span className="font-mono text-[#b5ff1a]">
                    <s className="text-slate-500 mr-1">₹749</s> FREE
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Test Series + Test IQ + Boosters</span>
                  <span className="font-mono text-[#b5ff1a]">
                    <s className="text-slate-500 mr-1">₹1,499</s> FREE
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>JEE Adv Papers + Backlog Mentor</span>
                  <span className="font-mono text-[#b5ff1a]">
                    <s className="text-slate-500 mr-1">₹3,999</s> FREE
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Guided Doubt Breakdown</span>
                  <span className="font-mono text-[#b5ff1a]">
                    <s className="text-slate-500 mr-1">₹499</s> FREE
                  </span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => navigate('learn', 'analytics')}
              className="w-full py-2 rounded-xl bg-[#b5ff1a] text-[#060d1f] text-xs font-extrabold hover:brightness-105 cursor-pointer"
            >
              Open 2027 PYQ Predictor →
            </button>
          </div>
        </div>
      </section>

      {/* Five Spaces Deck */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-amber-400">Five Spaces</p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Everything a JEE day needs, in one place.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPACES.map((sp) => (
            <button
              key={sp.id}
              onClick={() => navigate(sp.id)}
              className={`text-left rounded-2xl card-surface p-5 border ${sp.accent} hover:scale-[1.01] transition-all cursor-pointer flex flex-col justify-between gap-4`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-400">SPACE {sp.num}</span>
                  {sp.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{sp.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{sp.desc}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs font-mono">
                <span className="text-slate-400">{sp.tools}</span>
                <span className="text-[#b5ff1a] inline-flex items-center gap-1">
                  Open <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}

          {/* Season XP Card */}
          <div className="rounded-2xl bg-gradient-to-br from-[#b5ff1a]/15 via-slate-900 to-amber-500/10 border border-[#b5ff1a]/30 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#b5ff1a]">MERIT PROFILE</span>
                <Flame className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-white">{state.streakDays}-Day Study Streak</h3>
              <p className="text-sm text-slate-300">
                Earn XP strictly from solving PYQs, completing focus blocks, and winning Arena duels — never from buying plans.
              </p>
            </div>
            <button
              onClick={() => navigate('play-compete')}
              className="w-full py-2 rounded-xl bg-slate-950/80 border border-slate-700 text-xs font-mono text-[#b5ff1a] hover:border-[#b5ff1a] cursor-pointer"
            >
              View 6-Axis Rating Profile →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
