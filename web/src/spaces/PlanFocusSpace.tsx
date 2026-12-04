import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target
} from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { useApp } from '../context/AppContext';
import type { PlannerStages, Subject } from '../types/jee';

type PlanTab = 'planner' | 'focus' | 'mentor';

export const PlanFocusSpace: React.FC = () => {
  const { subTab, navigate, state, togglePlannerStage, addFocusSession, setTargetConfig } = useApp();

  const activeTab: PlanTab = (
    ['planner', 'focus', 'mentor'].includes(subTab) ? subTab : 'planner'
  ) as PlanTab;

  const [subjectFilter, setSubjectFilter] = useState<'All' | Subject>('All');

  // Focus Mode state
  const [presetMin, setPresetMin] = useState(25);
  const [secLeft, setSecLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [focusSubject, setFocusSubject] = useState<Subject>('Physics');
  const [focusChapter, setFocusChapter] = useState(CHAPTERS[0].name);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          addFocusSession(focusSubject, focusChapter, presetMin);
          return presetMin * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, presetMin, focusSubject, focusChapter, addFocusSession]);

  const totalStages = CHAPTERS.length * 5;
  const completedStages = useMemo(
    () =>
      CHAPTERS.reduce((acc, ch) => {
        const p = state.planner[ch.id];
        if (!p) return acc;
        return acc + Number(p.theory) + Number(p.dpp) + Number(p.pyqs) + Number(p.rev1) + Number(p.rev2);
      }, 0),
    [state.planner]
  );

  // 7-day Backlog Rescue Mentor generated from incomplete High-priority chapters
  const backlogPlan = useMemo(() => {
    const incomplete = CHAPTERS.filter((ch) => {
      const p = state.planner[ch.id];
      return !p || !p.pyqs || !p.theory;
    }).sort((a, b) => b.pyqCountRecent - a.pyqCountRecent);

    return Array.from({ length: 7 }, (_, dayIdx) => {
      const chA = incomplete[dayIdx % Math.max(1, incomplete.length)];
      const chB = incomplete[(dayIdx + 3) % Math.max(1, incomplete.length)];
      return {
        day: dayIdx + 1,
        primary: chA,
        secondary: chB,
        task: dayIdx === 6 ? 'Sunday Blitz: Full Mock + Mistakes Journal Review' : 'Theory/One-Shot + 20 Unique PYQs + 25m Focus Block'
      };
    });
  }, [state.planner]);

  const totalFocusMinutes = state.focusSessions.reduce((a, s) => a + s.minutes, 0);

  return (
    <div className="space-y-6 pb-14 pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-sky-400">
            Space 02 · Plan &amp; Focus
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            5-Stage Mastery Tracker, Focus Timer &amp; Free Backlog Mentor
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-[#b5ff1a]">
            {completedStages}/{totalStages} Stages ({Math.round((completedStages / totalStages) * 100)}%)
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-sky-300">
            {totalFocusMinutes}m Focused
          </span>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'planner', label: 'Planner Maker (5 Stages)', icon: <CalendarCheck2 className="w-4 h-4" /> },
          { id: 'focus', label: 'Focus Mode Timer', icon: <Clock className="w-4 h-4" /> },
          { id: 'mentor', label: '7-Day Backlog Rescue Mentor (Free)', icon: <Sparkles className="w-4 h-4" /> }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => navigate('plan-focus', t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 cursor-pointer ${
              activeTab === t.id
                ? 'bg-[#b5ff1a] text-[#060d1f] border-[#b5ff1a]'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-600'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: PLANNER MAKER */}
      {activeTab === 'planner' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl card-surface p-4">
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Physics', 'Chemistry', 'Mathematics'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSubjectFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer ${
                    subjectFilter === s
                      ? 'bg-[#b5ff1a] text-[#060d1f] font-bold'
                      : 'bg-slate-900 text-slate-300'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Exam Target:</span>
              <select
                value={state.targetExam}
                onChange={(e) =>
                  setTargetConfig(
                    e.target.value as 'JEE Main 2027' | 'JEE Advanced 2027',
                    state.examTargetDate
                  )
                }
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white"
              >
                <option value="JEE Main 2027">JEE Main 2027</option>
                <option value="JEE Advanced 2027">JEE Advanced 2027</option>
              </select>
              <input
                type="date"
                value={state.examTargetDate}
                onChange={(e) => setTargetConfig(state.targetExam, e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white font-mono"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            {CHAPTERS.filter((c) => subjectFilter === 'All' || c.subject === subjectFilter).map((ch) => {
              const p: PlannerStages = state.planner[ch.id] ?? {
                theory: false,
                dpp: false,
                pyqs: false,
                rev1: false,
                rev2: false
              };
              const doneCount = Number(p.theory) + Number(p.dpp) + Number(p.pyqs) + Number(p.rev1) + Number(p.rev2);
              return (
                <div
                  key={ch.id}
                  className="rounded-2xl card-surface p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-mono">
                      <span className="text-[#b5ff1a]">{ch.subject}</span>
                      <span className="text-slate-500">· Class {ch.classLevel}</span>
                      <span className="text-amber-300">· {ch.pyqCountRecent} recent PYQs</span>
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">{ch.name}</div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        ['theory', 'Theory'],
                        ['dpp', 'DPP'],
                        ['pyqs', 'PYQs'],
                        ['rev1', 'Rev 1'],
                        ['rev2', 'Rev 2']
                      ] as [keyof PlannerStages, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => togglePlannerStage(ch.id, key)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                          p[key]
                            ? 'bg-[#b5ff1a] text-[#060d1f] border-[#b5ff1a]'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        {p[key] ? '✓ ' : ''}
                        {label}
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-mono text-slate-400 w-9 text-right">
                      {doneCount}/5
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: FOCUS MODE TIMER */}
      {activeTab === 'focus' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-2xl card-surface p-6 space-y-6 border-sky-500/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono text-sky-400">DISTRACTION-FREE STUDY BLOCK</span>
                <h3 className="text-xl font-bold text-white">Focus Timer</h3>
              </div>
              <div className="flex gap-1.5">
                {[15, 25, 50, 90].map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setRunning(false);
                      setPresetMin(m);
                      setSecLeft(m * 60);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer ${
                      presetMin === m
                        ? 'bg-sky-400 text-slate-950 font-bold'
                        : 'bg-slate-900 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Subject</label>
                <select
                  value={focusSubject}
                  onChange={(e) => setFocusSubject(e.target.value as Subject)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                >
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Mathematics">Mathematics</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Chapter</label>
                <select
                  value={focusChapter}
                  onChange={(e) => setFocusChapter(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                >
                  {CHAPTERS.filter((c) => c.subject === focusSubject).map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="py-6 text-center rounded-2xl bg-slate-950 border border-slate-800">
              <div className="text-6xl font-extrabold font-mono text-white tracking-tight">
                {String(Math.floor(secLeft / 60)).padStart(2, '0')}:
                {String(secLeft % 60).padStart(2, '0')}
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Earns +4 XP per minute &amp; completes Daily Trifecta at 25m
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setRunning((r) => !r)}
                className="flex-1 py-3 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {running ? 'Pause Session' : 'Start Focus Block'}
              </button>
              <button
                onClick={() => {
                  const elapsedMin = Math.max(1, Math.round((presetMin * 60 - secLeft) / 60) || presetMin);
                  addFocusSession(focusSubject, focusChapter, elapsedMin);
                  setRunning(false);
                  setSecLeft(presetMin * 60);
                }}
                className="px-4 py-3 rounded-xl bg-sky-500/20 border border-sky-500/40 text-sky-300 font-bold text-xs cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 inline mr-1" /> Complete &amp; Log
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setSecLeft(presetMin * 60);
                }}
                className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl card-surface p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Recent Focus Sessions</h3>
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <div className="space-y-2 max-h-[380px] overflow-y-auto">
              {state.focusSessions.map((fs) => (
                <div
                  key={fs.id}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{fs.chapterName}</div>
                    <div className="text-slate-400 font-mono">{fs.subject}</div>
                  </div>
                  <span className="font-mono font-bold text-[#b5ff1a]">{fs.minutes} min</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BACKLOG MENTOR */}
      {activeTab === 'mentor' && (
        <div className="space-y-4">
          <div className="rounded-2xl card-surface p-5 border-amber-500/30 flex items-center gap-3">
            <Target className="w-6 h-6 text-amber-400 shrink-0" />
            <div>
              <h3 className="text-base font-bold text-white">
                Dynamic 7-Day Backlog Rescue Plan (Auto-Built from Your Unfinished Chapters)
              </h3>
              <p className="text-xs text-slate-400">
                Prioritizes unfinished chapters with the highest 2024–26 PYQ weightage first — zero paid mentorship fee.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {backlogPlan.map((d) => (
              <div key={d.day} className="rounded-2xl card-surface p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#b5ff1a]/15 text-[#b5ff1a] font-bold">
                    DAY {d.day}
                  </span>
                  <span className="text-slate-400">~4.5 hrs</span>
                </div>
                {d.primary && (
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="text-[11px] font-mono text-sky-400">Morning High-ROI</div>
                    <div className="text-sm font-bold text-white">{d.primary.name}</div>
                    <div className="text-[11px] text-slate-400">{d.primary.recommendedTeacher}</div>
                  </div>
                )}
                {d.secondary && (
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="text-[11px] font-mono text-amber-300">Evening Practice</div>
                    <div className="text-sm font-bold text-white">{d.secondary.name}</div>
                  </div>
                )}
                <p className="text-xs text-slate-300">{d.task}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
