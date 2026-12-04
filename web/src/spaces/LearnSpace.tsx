import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookmarkPlus,
  CheckCircle2,
  ChevronRight,
  Cpu,
  FlaskConical,
  Layers,
  Play,
  RotateCw,
  Shuffle,
  Sliders,
  Sparkles,
  Trash2
} from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { QUESTIONS, TEST_PAPERS } from '../data/questions';
import { useApp } from '../context/AppContext';
import { CbtSimulator } from '../components/CbtSimulator';
import type { Subject } from '../types/jee';

type LearnTab = 'cbt' | 'unique-pyqs' | 'analytics' | 'ncert' | 'notes' | 'mistakes' | 'doubt';

export const LearnSpace: React.FC = () => {
  const {
    subTab,
    navigate,
    activeTestPaperId,
    customQuestionIds,
    launchTest,
    closeTest,
    state,
    incrementDailyPyq,
    addMistake,
    toggleMistakeResolved,
    deleteMistake
  } = useApp();

  const activeTab: LearnTab = (
    ['cbt', 'unique-pyqs', 'analytics', 'ncert', 'notes', 'mistakes', 'doubt'].includes(subTab)
      ? subTab
      : 'cbt'
  ) as LearnTab;

  // Unique PYQs state
  const [uniqueSubject, setUniqueSubject] = useState<'All' | Subject>('All');
  const [revealedSol, setRevealedSol] = useState<Record<string, boolean>>({});
  const [inlineAnswers, setInlineAnswers] = useState<Record<string, string>>({});

  // Custom Test Builder state
  const [builderSubjects, setBuilderSubjects] = useState<Subject[]>(['Physics', 'Chemistry', 'Mathematics']);
  const [builderDifficulty, setBuilderDifficulty] = useState<'All' | 'Easy' | 'Moderate' | 'Hard'>('All');
  const [builderCount, setBuilderCount] = useState(6);

  // Analytics & 2027 Predictor state
  const [yearWindow, setYearWindow] = useState<'recent' | 'all'>('recent');
  const [analyticsSubject, setAnalyticsSubject] = useState<'All' | Subject>('All');

  // NCERT & Notes state
  const [selectedChapterId, setSelectedChapterId] = useState(CHAPTERS[0].id);
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Free Doubt Studio state
  const [doubtInput, setDoubtInput] = useState('');
  const [doubtResult, setDoubtResult] = useState<{
    matchedChapters: typeof CHAPTERS;
    matchedQuestions: typeof QUESTIONS;
    checklist: string[];
  } | null>(null);

  const selectedChapter = CHAPTERS.find((c) => c.id === selectedChapterId) ?? CHAPTERS[0];
  const allFlashcards = useMemo(
    () =>
      CHAPTERS.flatMap((c) =>
        c.flashcards.map((fc) => ({ ...fc, chapterName: c.name, subject: c.subject }))
      ),
    []
  );

  if (activeTestPaperId) {
    return (
      <CbtSimulator
        testId={activeTestPaperId}
        customQuestionIds={customQuestionIds}
        onExit={closeTest}
      />
    );
  }

  const handleBuildCustomTest = () => {
    const pool = QUESTIONS.filter(
      (q) =>
        builderSubjects.includes(q.subject) &&
        (builderDifficulty === 'All' || q.difficulty === builderDifficulty)
    ).slice(0, builderCount);
    if (pool.length === 0) return;
    launchTest(`custom-${Date.now()}`, pool.map((q) => q.id));
  };

  const handleLaunchScoreBooster = () => {
    const weakSubjects = new Set(state.mistakes.filter((m) => !m.resolved).map((m) => m.subject));
    const pool = QUESTIONS.filter((q) => weakSubjects.size === 0 || weakSubjects.has(q.subject)).slice(0, 8);
    launchTest(`booster-${Date.now()}`, pool.map((q) => q.id));
  };

  const handleSolveDoubt = () => {
    const q = doubtInput.trim().toLowerCase();
    if (!q) return;
    const tokens = q.split(/\s+/).filter((t) => t.length > 2);
    const matchedChapters = CHAPTERS.filter((c) =>
      tokens.some(
        (tok) =>
          c.name.toLowerCase().includes(tok) ||
          c.topics.some((tp) => tp.toLowerCase().includes(tok)) ||
          c.formulas.some((f) => f.title.toLowerCase().includes(tok))
      )
    ).slice(0, 3);
    const matchedQuestions = QUESTIONS.filter((qu) =>
      tokens.some(
        (tok) =>
          qu.prompt.toLowerCase().includes(tok) ||
          qu.conceptCluster.toLowerCase().includes(tok) ||
          qu.trapNote.toLowerCase().includes(tok)
      )
    ).slice(0, 3);
    setDoubtResult({
      matchedChapters: matchedChapters.length ? matchedChapters : CHAPTERS.slice(0, 2),
      matchedQuestions,
      checklist: [
        '1. Identify conserved quantities or symmetry (Energy, Charge, Angular Momentum, King Property, ΔG° additivity).',
        '2. Verify units, temperature in Kelvin, and sign conventions before substituting numbers.',
        '3. Cross-check edge conditions (battery connected vs disconnected, acidic vs neutral medium, n×n determinant order).'
      ]
    });
  };

  const TABS: { id: LearnTab; label: string; badge?: string }[] = [
    { id: 'cbt', label: 'CBT Tests & PYQ Papers', badge: 'Free' },
    { id: 'unique-pyqs', label: 'Unique PYQs', badge: 'Was ₹749' },
    { id: 'analytics', label: '2027 Predictor & Trends' },
    { id: 'ncert', label: 'NCERT X-Ray', badge: 'Was ₹499' },
    { id: 'notes', label: 'Notes, Formulas & Flashcards', badge: 'Was ₹299' },
    { id: 'mistakes', label: `Mistakes Journal (${state.mistakes.length})` },
    { id: 'doubt', label: 'Free Doubt Solver', badge: '₹0 Credits' }
  ];

  return (
    <div className="space-y-6 pb-14 pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-[#b5ff1a]">
            Space 01 · Learn &amp; Test Engine
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            All PYQs, Mocks, NCERT X-Ray &amp; Notes — Unlocked
          </h1>
        </div>
        <button
          onClick={handleLaunchScoreBooster}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold hover:bg-amber-500/25 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" /> Auto-Generate Score Booster Test
        </button>
      </div>

      {/* Sub-tab Strip */}
      <div className="flex flex-wrap items-center gap-2 pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => navigate('learn', t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap flex items-center gap-2 cursor-pointer transition ${
              activeTab === t.id
                ? 'bg-[#b5ff1a] text-[#060d1f] border-[#b5ff1a]'
                : 'bg-slate-900/80 text-slate-200 border-slate-800 hover:border-slate-600'
            }`}
          >
            <span>{t.label}</span>
            {t.badge && (
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                  activeTab === t.id
                    ? 'bg-slate-950 text-[#b5ff1a] border border-slate-950'
                    : 'bg-[#b5ff1a]/20 text-[#d4ff66] border border-[#b5ff1a]/30'
                }`}
              >
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB 1: CBT TESTS & CUSTOM BUILDER */}
      {activeTab === 'cbt' && (
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEST_PAPERS.map((paper) => (
              <div key={paper.id} className="rounded-2xl card-surface p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-2 py-0.5 rounded bg-[#b5ff1a]/15 text-[#b5ff1a]">{paper.category}</span>
                    <span className="text-slate-400">
                      {paper.questionIds.length} Qs · {paper.durationMin}m
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">{paper.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{paper.description}</p>
                </div>
                <button
                  onClick={() => launchTest(paper.id)}
                  className="w-full py-2.5 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-extrabold text-xs flex items-center justify-center gap-1.5 hover:brightness-105 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Start {paper.exam} CBT Free
                </button>
              </div>
            ))}
          </div>

          {/* Build Your Own Test */}
          <div className="rounded-2xl card-surface p-6 space-y-4 border-sky-500/30">
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-sky-400" />
              <h3 className="text-lg font-bold text-white">Build Your Own Custom Test (Free)</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400">Subjects</label>
                <div className="flex flex-wrap gap-2">
                  {(['Physics', 'Chemistry', 'Mathematics'] as Subject[]).map((s) => {
                    const on = builderSubjects.includes(s);
                    return (
                      <button
                        key={s}
                        onClick={() =>
                          setBuilderSubjects((prev) =>
                            on && prev.length > 1 ? prev.filter((x) => x !== s) : on ? prev : [...prev, s]
                          )
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                          on
                            ? 'bg-sky-500/20 text-sky-300 border-sky-500/50'
                            : 'bg-slate-900 text-slate-400 border-slate-700'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400">Difficulty</label>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Easy', 'Moderate', 'Hard'] as const).map((d) => (
                    <button
                      key={d}
                      onClick={() => setBuilderDifficulty(d)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        builderDifficulty === d
                          ? 'bg-[#b5ff1a] text-[#060d1f] border-[#b5ff1a]'
                          : 'bg-slate-900 text-slate-400 border-slate-700'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400">
                  Questions: <span className="text-[#b5ff1a]">{builderCount}</span>
                </label>
                <input
                  type="range"
                  min={3}
                  max={18}
                  value={builderCount}
                  onChange={(e) => setBuilderCount(Number(e.target.value))}
                  className="w-full accent-[#b5ff1a]"
                />
              </div>
            </div>
            <button
              onClick={handleBuildCustomTest}
              className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-extrabold text-xs hover:brightness-105 cursor-pointer"
            >
              Launch Custom CBT Test →
            </button>
          </div>

          {/* Past Test IQ Attempts */}
          {state.testAttempts.length > 0 && (
            <div className="rounded-2xl card-surface p-5 space-y-3">
              <h3 className="text-base font-bold text-white">Your Test IQ History</h3>
              <div className="space-y-2">
                {state.testAttempts.map((att) => (
                  <div
                    key={att.id}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white">{att.testTitle}</div>
                      <div className="text-slate-400 font-mono">
                        {new Date(att.completedAt).toLocaleString()} · Accuracy {att.accuracyPct}%
                      </div>
                    </div>
                    <div className="font-mono text-sm font-bold text-[#b5ff1a]">
                      {att.score}/{att.maxScore}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: UNIQUE PYQS */}
      {activeTab === 'unique-pyqs' && (
        <div className="space-y-5">
          <div className="rounded-2xl card-surface p-4 flex flex-wrap items-center justify-between gap-3 border-[#b5ff1a]/30">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-[#b5ff1a]" />
              <div>
                <h3 className="text-sm font-bold text-white">
                  Unique PYQ Concept Clustering (Unlocked Free)
                </h3>
                <p className="text-xs text-slate-400">
                  Every repeated NTA/JEE concept folded into 1 representative high-yield question with repeat history &amp; trap alert.
                </p>
              </div>
            </div>
            <div className="flex gap-1.5">
              {(['All', 'Physics', 'Chemistry', 'Mathematics'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setUniqueSubject(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer ${
                    uniqueSubject === s
                      ? 'bg-[#b5ff1a] text-[#060d1f] font-bold'
                      : 'bg-slate-900 text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {QUESTIONS.filter((q) => uniqueSubject === 'All' || q.subject === uniqueSubject).map((q) => {
              const ch = CHAPTERS.find((c) => c.id === q.chapterId);
              const picked = inlineAnswers[q.id];
              const isRevealed = Boolean(revealedSol[q.id]);

              return (
                <div key={q.id} className="rounded-2xl card-surface p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="px-2 py-0.5 rounded bg-[#b5ff1a]/15 text-[#b5ff1a]">
                        {q.conceptCluster}
                      </span>
                      <span className="text-slate-400">
                        {q.subject} · {ch?.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      {q.repeatYears.map((yr) => (
                        <span
                          key={yr}
                          className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] font-mono text-slate-300"
                        >
                          {yr}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-white leading-relaxed">{q.prompt}</p>

                  {q.options ? (
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => {
                        const isChosen = picked === String(idx);
                        const isAnswer = q.correctAnswer.split(',').includes(String(idx));
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              setInlineAnswers((a) => ({ ...a, [q.id]: String(idx) }));
                              if (!revealedSol[q.id]) {
                                setRevealedSol((r) => ({ ...r, [q.id]: true }));
                                incrementDailyPyq(1);
                              }
                            }}
                            className={`text-left p-2.5 rounded-xl border text-xs flex items-center gap-2 cursor-pointer ${
                              isRevealed && isAnswer
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200'
                                : isRevealed && isChosen && !isAnswer
                                ? 'bg-rose-500/20 border-rose-500 text-rose-200'
                                : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-[#b5ff1a]/50'
                            }`}
                          >
                            <span className="font-mono font-bold">{String.fromCharCode(65 + idx)})</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={picked ?? ''}
                        onChange={(e) => setInlineAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                        placeholder="Enter integer / decimal..."
                        className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs font-mono text-white"
                      />
                      <button
                        onClick={() => {
                          setRevealedSol((r) => ({ ...r, [q.id]: true }));
                          incrementDailyPyq(1);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#b5ff1a] text-[#060d1f] text-xs font-bold cursor-pointer"
                      >
                        Check Answer
                      </button>
                    </div>
                  )}

                  {isRevealed && (
                    <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[#b5ff1a] font-bold">
                          Answer: {q.options ? q.options[Number(q.correctAnswer.split(',')[0])] : q.correctAnswer}
                        </span>
                        <button
                          onClick={() =>
                            addMistake({
                              questionId: q.id,
                              chapterName: ch?.name ?? q.subject,
                              subject: q.subject,
                              reason: 'Conceptual Gap',
                              note: `${q.conceptCluster}: ${q.trapNote}`
                            })
                          }
                          className="inline-flex items-center gap-1 text-amber-300 hover:underline cursor-pointer"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" /> Save to Mistakes
                        </button>
                      </div>
                      {q.solutionSteps.map((s, i) => (
                        <p key={i} className="text-slate-300">
                          {i + 1}. {s}
                        </p>
                      ))}
                      <p className="text-amber-300 pt-1">
                        <strong>Trap:</strong> {q.trapNote}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: PYQ ANALYSIS & 2027 PREDICTOR */}
      {activeTab === 'analytics' && (
        <div className="space-y-5">
          <div className="rounded-2xl card-surface p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#b5ff1a]" />
              <div>
                <h3 className="text-base font-bold text-white">PYQ Weightage &amp; 2027 Shift Predictor</h3>
                <p className="text-xs text-slate-400">
                  Switch between 2024–26 rationalized syllabus vs 2019–26 historical data.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setYearWindow('recent')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer ${
                  yearWindow === 'recent' ? 'bg-[#b5ff1a] text-[#060d1f] font-bold' : 'bg-slate-900 text-slate-300'
                }`}
              >
                2024–26 (New Syllabus)
              </button>
              <button
                onClick={() => setYearWindow('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer ${
                  yearWindow === 'all' ? 'bg-[#b5ff1a] text-[#060d1f] font-bold' : 'bg-slate-900 text-slate-300'
                }`}
              >
                2019–26 (All Years)
              </button>
              <select
                value={analyticsSubject}
                onChange={(e) => setAnalyticsSubject(e.target.value as 'All' | Subject)}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
              >
                <option value="All">All Subjects</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {CHAPTERS.filter((c) => analyticsSubject === 'All' || c.subject === analyticsSubject)
              .sort((a, b) =>
                yearWindow === 'recent'
                  ? b.pyqCountRecent - a.pyqCountRecent
                  : b.pyqCountAll - a.pyqCountAll
              )
              .map((ch) => {
                const count = yearWindow === 'recent' ? ch.pyqCountRecent : ch.pyqCountAll;
                const maxVal = yearWindow === 'recent' ? 200 : 500;
                const widthPct = Math.min(100, Math.round((count / maxVal) * 100));
                return (
                  <div key={ch.id} className="rounded-2xl card-surface p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono text-[#b5ff1a]">
                          {ch.subject} · Class {ch.classLevel} · {ch.priority} Priority
                        </span>
                        <h4 className="text-sm font-bold text-white">{ch.name}</h4>
                      </div>
                      <div className="text-right font-mono">
                        <div className="text-base font-extrabold text-white">{count} PYQs</div>
                        <div className="text-[11px] text-amber-300">
                          2027 Pred: {ch.predictor2027Jan} Jan / {ch.predictor2027Apr} Apr
                        </div>
                      </div>
                    </div>

                    <div className="h-2.5 rounded-full bg-slate-900 overflow-hidden">
                      <div className="h-full bg-[#b5ff1a] rounded-full" style={{ width: `${widthPct}%` }} />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>
                        Mix: {ch.difficultyMix.easy}% Easy · {ch.difficultyMix.moderate}% Mod ·{' '}
                        {ch.difficultyMix.hard}% Hard
                      </span>
                      <span>{ch.ncertHits} NCERT hits</span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* TAB 4: NCERT X-RAY */}
      {activeTab === 'ncert' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs font-mono uppercase text-amber-400 px-1">
              Select Chapter ({CHAPTERS.length})
            </div>
            <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
              {CHAPTERS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedChapterId(c.id)}
                  className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                    c.id === selectedChapter.id
                      ? 'bg-[#b5ff1a]/15 border-[#b5ff1a] text-white'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-[#b5ff1a]">{c.subject}</span>
                    <span className="text-slate-400">{c.ncertHits} NCERT hits</span>
                  </div>
                  <div className="text-sm font-semibold mt-0.5">{c.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl card-surface p-5 space-y-4 border-[#b5ff1a]/30">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-[#b5ff1a]">NCERT X-Ray · Unlocked Free</span>
                  <h3 className="text-xl font-bold text-white">{selectedChapter.name}</h3>
                </div>
                <FlaskConical className="w-5 h-5 text-[#b5ff1a]" />
              </div>

              {selectedChapter.ncertMappings.map((nm) => (
                <div key={nm.id} className="rounded-xl bg-slate-950/90 border border-slate-800 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-amber-300">
                      {nm.classBook} · {nm.section}
                    </span>
                    <div className="flex gap-1">
                      {nm.pyqYears.map((y) => (
                        <span key={y} className="px-2 py-0.5 rounded bg-[#b5ff1a]/15 text-[#b5ff1a]">
                          {y}
                        </span>
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-sm text-white italic border-l-2 border-[#b5ff1a] pl-3">
                    “{nm.excerpt}”
                  </blockquote>
                  <p className="text-xs text-slate-300">
                    <strong className="text-sky-300">NTA Angle:</strong> {nm.conceptNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: NOTES, FORMULAS & FLASHCARDS */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          {/* Interactive Flashcard Deck */}
          <div className="rounded-2xl card-surface p-6 border-amber-500/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono text-amber-400">
                  Interactive Concept Flashcards ({cardIdx + 1}/{allFlashcards.length})
                </span>
                <h3 className="text-lg font-bold text-white">Active Recall Deck</h3>
              </div>
              <button
                onClick={() => {
                  setCardIdx(Math.floor(Math.random() * allFlashcards.length));
                  setCardFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" /> Shuffle
              </button>
            </div>

            {allFlashcards[cardIdx] && (
              <div
                onClick={() => setCardFlipped((f) => !f)}
                className="min-h-[150px] rounded-2xl bg-slate-950 border border-slate-700 hover:border-[#b5ff1a] p-6 flex flex-col items-center justify-center text-center cursor-pointer transition"
              >
                <span className="text-[11px] font-mono text-[#b5ff1a] mb-2">
                  {allFlashcards[cardIdx].subject} · {allFlashcards[cardIdx].chapterName} ·{' '}
                  {cardFlipped ? 'ANSWER' : 'QUESTION (Click to Flip)'}
                </span>
                <p className="text-base sm:text-lg font-semibold text-white max-w-2xl">
                  {cardFlipped ? allFlashcards[cardIdx].back : allFlashcards[cardIdx].front}
                </p>
              </div>
            )}

            <div className="flex justify-between">
              <button
                onClick={() => {
                  setCardIdx((i) => (i - 1 + allFlashcards.length) % allFlashcards.length);
                  setCardFlipped(false);
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white cursor-pointer"
              >
                ← Previous Card
              </button>
              <button
                onClick={() => setCardFlipped((f) => !f)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" /> Flip Card
              </button>
              <button
                onClick={() => {
                  setCardIdx((i) => (i + 1) % allFlashcards.length);
                  setCardFlipped(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#b5ff1a] text-[#060d1f] text-xs font-extrabold cursor-pointer"
              >
                Next Card →
              </button>
            </div>
          </div>

          {/* Chapter Notes & Formula Sheets */}
          <div className="grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-4 space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {CHAPTERS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedChapterId(c.id)}
                  className={`w-full text-left p-3 rounded-xl border cursor-pointer ${
                    c.id === selectedChapter.id
                      ? 'bg-[#b5ff1a]/15 border-[#b5ff1a] text-white'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="text-[11px] font-mono text-[#b5ff1a]">{c.subject}</div>
                  <div className="text-sm font-semibold">{c.name}</div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="rounded-2xl card-surface p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{selectedChapter.name} · High-Yield Notes</h3>
                  <button
                    onClick={() => window.print()}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-[#b5ff1a] cursor-pointer"
                  >
                    Print / Save PDF
                  </button>
                </div>
                <ul className="space-y-2">
                  {selectedChapter.notesSummary.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-200">
                      <ChevronRight className="w-4 h-4 text-[#b5ff1a] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl card-surface p-5 space-y-3">
                <h4 className="text-base font-bold text-white">Formula Sheet ({selectedChapter.formulas.length})</h4>
                <div className="space-y-2.5">
                  {selectedChapter.formulas.map((f) => (
                    <div key={f.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">{f.title}</span>
                        <span className="font-mono text-amber-300">{f.pyqHits} PYQ hits</span>
                      </div>
                      <div className="font-mono text-sm text-[#b5ff1a]">{f.expression}</div>
                      <div className="text-xs text-slate-400">{f.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: MISTAKES JOURNAL */}
      {activeTab === 'mistakes' && (
        <div className="space-y-4">
          <div className="rounded-2xl card-surface p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white">Mistakes Journal</h3>
              <p className="text-xs text-slate-400">
                Track every silly slip, forgotten formula, or conceptual trap before exam day.
              </p>
            </div>
            <span className="font-mono text-xs text-[#b5ff1a]">
              {state.mistakes.filter((m) => m.resolved).length}/{state.mistakes.length} Resolved
            </span>
          </div>

          {state.mistakes.length === 0 ? (
            <div className="rounded-2xl card-surface p-8 text-center text-sm text-slate-400">
              No mistakes logged yet. Save traps from any CBT test or Unique PYQ!
            </div>
          ) : (
            <div className="space-y-3">
              {state.mistakes.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-2xl card-surface p-4 flex flex-wrap items-start justify-between gap-3 ${
                    m.resolved ? 'opacity-60' : ''
                  }`}
                >
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="text-[#b5ff1a]">{m.subject}</span>
                      <span className="text-slate-400">· {m.chapterName}</span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">{m.reason}</span>
                      <span className="text-slate-500">{m.createdAt}</span>
                    </div>
                    <p className="text-sm text-white">{m.note}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleMistakeResolved(m.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        m.resolved
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-900 text-slate-300 border-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />
                      {m.resolved ? 'Resolved' : 'Mark Fixed'}
                    </button>
                    <button
                      onClick={() => deleteMistake(m.id)}
                      className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 cursor-pointer"
                      title="Delete note"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 7: FREE DOUBT SOLVER */}
      {activeTab === 'doubt' && (
        <div className="rounded-2xl card-surface p-6 space-y-5 border-[#b5ff1a]/30">
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-[#b5ff1a]" />
            <div>
              <span className="text-xs font-mono text-[#b5ff1a]">
                Unlimited Free Doubt Lookup · Zero Credit Packs
              </span>
              <h3 className="text-xl font-bold text-white">Instant Concept, Formula &amp; PYQ Trap Finder</h3>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={doubtInput}
              onChange={(e) => setDoubtInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSolveDoubt()}
              placeholder="e.g. Carnot Kelvin, dielectric capacitor disconnected, skew lines shortest distance, Co3+ diamagnetic..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#b5ff1a]"
            />
            <button
              onClick={handleSolveDoubt}
              className="px-5 py-3 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-extrabold text-sm cursor-pointer"
            >
              Solve Concept Free
            </button>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {['Photoelectric stopping potential', 'Skew lines shortest distance', 'Co3+ oxalate diamagnetic', 'King property definite integral'].map(
              (sample) => (
                <button
                  key={sample}
                  onClick={() => setDoubtInput(sample)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:border-[#b5ff1a] cursor-pointer"
                >
                  {sample}
                </button>
              )
            )}
          </div>

          {doubtResult && (
            <div className="space-y-4 pt-2 border-t border-slate-800">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-xs font-mono text-[#b5ff1a]">Relevant Chapters &amp; Formulas</div>
                  {doubtResult.matchedChapters.map((c) => (
                    <div key={c.id} className="space-y-1 pb-2 border-b border-slate-900 last:border-0">
                      <div className="text-sm font-bold text-white">{c.name}</div>
                      {c.formulas.slice(0, 2).map((f) => (
                        <div key={f.id} className="text-xs font-mono text-sky-300">
                          {f.title}: {f.expression}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-xs font-mono text-amber-400">3-Step JEE Breakdown Method</div>
                  {doubtResult.checklist.map((step, i) => (
                    <p key={i} className="text-xs text-slate-300">
                      {step}
                    </p>
                  ))}
                </div>
              </div>

              {doubtResult.matchedQuestions.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#b5ff1a]">Matching Solved PYQs &amp; Trap Notes:</div>
                  {doubtResult.matchedQuestions.map((mq) => (
                    <div key={mq.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
                      <div className="font-semibold text-white">{mq.prompt}</div>
                      {mq.solutionSteps.map((s, idx) => (
                        <p key={idx} className="text-slate-300">
                          {idx + 1}. {s}
                        </p>
                      ))}
                      <p className="text-amber-300 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> {mq.trapNote}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
