import React, { useMemo, useState } from 'react';
import { Calendar, Compass, Download, FileText, Map, PlaySquare } from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { FREE_RESOURCES } from '../data/resources';
import { useApp } from '../context/AppContext';
import type { Subject } from '../types/jee';

type ResTab = 'roadmap' | 'oneshot-planner' | 'library';

export const ResourcesSpace: React.FC = () => {
  const { subTab, navigate } = useApp();
  const activeTab: ResTab = (
    ['roadmap', 'oneshot-planner', 'library'].includes(subTab) ? subTab : 'roadmap'
  ) as ResTab;

  // One-Shot Planner state
  const [seriesMode, setSeriesMode] = useState<'shortest' | 'manzil' | 'full'>('manzil');
  const [dailyHours, setDailyHours] = useState(5);
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>([
    'Physics',
    'Chemistry',
    'Mathematics'
  ]);
  const [activeDocId, setActiveDocId] = useState<string>(FREE_RESOURCES[0].id);
  const [baseTimestamp] = useState(() => Date.now());

  const scheduleData = useMemo(() => {
    const mult = seriesMode === 'shortest' ? 0.75 : seriesMode === 'full' ? 1.6 : 1;
    const eligible = CHAPTERS.filter((c) => selectedSubjects.includes(c.subject)).sort(
      (a, b) => b.pyqCountRecent - a.pyqCountRecent
    );

    let totalHours = 0;
    const days: { day: number; items: { name: string; subject: Subject; hours: number; teacher: string }[] }[] = [];
    let currentDay = 1;
    let remainingInDay = dailyHours;
    let dayBucket: { name: string; subject: Subject; hours: number; teacher: string }[] = [];

    eligible.forEach((ch) => {
      const hrs = Number((ch.oneShotHours * mult).toFixed(1));
      totalHours += hrs;
      if (hrs > remainingInDay && dayBucket.length > 0) {
        days.push({ day: currentDay, items: dayBucket });
        currentDay += 1;
        dayBucket = [];
        remainingInDay = dailyHours;
      }
      dayBucket.push({
        name: ch.name,
        subject: ch.subject,
        hours: hrs,
        teacher: ch.recommendedTeacher
      });
      remainingInDay = Math.max(0, remainingInDay - hrs);
    });
    if (dayBucket.length > 0) {
      days.push({ day: currentDay, items: dayBucket });
    }

    const finishDate = new Date(baseTimestamp + days.length * 86400000).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    return { totalHours: Math.round(totalHours), days, finishDate };
  }, [seriesMode, dailyHours, selectedSubjects, baseTimestamp]);

  const activeDoc = FREE_RESOURCES.find((d) => d.id === activeDocId) ?? FREE_RESOURCES[0];

  const downloadMarkdown = (title: string, content: string) => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-14 pt-6">
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
          Space 04 · Free Resources
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Chapter Roadmap, One-Shot Schedule Maker &amp; Cheat Sheets
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'roadmap', label: 'Chapter Roadmap & Recommendations', icon: <Map className="w-4 h-4" /> },
          { id: 'oneshot-planner', label: 'Interactive One-Shot Planner', icon: <Calendar className="w-4 h-4" /> },
          { id: 'library', label: 'Downloadable Formula & Strategy Library', icon: <FileText className="w-4 h-4" /> }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => navigate('resources', t.id)}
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

      {/* TAB 1: ROADMAP */}
      {activeTab === 'roadmap' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHAPTERS.map((ch) => {
            const badgeCls =
              ch.recommendedMode === 'One shot'
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                : ch.recommendedMode === 'Full lectures'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                : 'bg-sky-500/15 text-sky-300 border-sky-500/30';
            return (
              <div key={ch.id} className="rounded-2xl card-surface p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#b5ff1a]">{ch.subject}</span>
                  <span className={`px-2 py-0.5 rounded border ${badgeCls}`}>{ch.recommendedMode}</span>
                </div>
                <h3 className="text-sm font-bold text-white">{ch.name}</h3>
                <div className="text-xs text-slate-300 flex items-center gap-1.5">
                  <PlaySquare className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>{ch.recommendedTeacher}</span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800">
                  <span>~{ch.oneShotHours}h One-Shot</span>
                  <span>{ch.pyqCountRecent} recent PYQs</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: ONE-SHOT SCHEDULE GENERATOR */}
      {activeTab === 'oneshot-planner' && (
        <div className="space-y-5">
          <div className="rounded-2xl card-surface p-5 grid md:grid-cols-3 gap-5 border-[#b5ff1a]/30">
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 block">Lecture Series Mode</label>
              <div className="flex flex-col gap-1.5">
                {[
                  ['shortest', 'Rapid Revision / Eduniti (0.75× hrs)'],
                  ['manzil', 'PW Manzil / Bounceback (Standard)'],
                  ['full', 'Deep Mastery Full Lectures (1.6× hrs)']
                ].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => setSeriesMode(val as 'shortest' | 'manzil' | 'full')}
                    className={`px-3 py-2 rounded-xl text-left text-xs font-semibold border cursor-pointer ${
                      seriesMode === val
                        ? 'bg-[#b5ff1a]/15 text-[#b5ff1a] border-[#b5ff1a]'
                        : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-mono text-slate-400 block">
                Daily Lecture Budget: <span className="text-[#b5ff1a]">{dailyHours} hrs/day</span>
              </label>
              <input
                type="range"
                min={2}
                max={12}
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="w-full accent-[#b5ff1a]"
              />
              <div className="flex flex-wrap gap-1.5 pt-2">
                {(['Physics', 'Chemistry', 'Mathematics'] as Subject[]).map((s) => {
                  const on = selectedSubjects.includes(s);
                  return (
                    <button
                      key={s}
                      onClick={() =>
                        setSelectedSubjects((prev) =>
                          on && prev.length > 1 ? prev.filter((x) => x !== s) : on ? prev : [...prev, s]
                        )
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        on
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-900 text-slate-400 border-slate-700'
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-center space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
                <Compass className="w-4 h-4" /> COMPUTED FINISH TIMELINE
              </div>
              <div className="text-3xl font-extrabold font-mono text-[#b5ff1a]">
                {scheduleData.days.length} Days
              </div>
              <div className="text-xs text-slate-300">
                Total {scheduleData.totalHours} lecture hrs · Finish by{' '}
                <strong className="text-white">{scheduleData.finishDate}</strong>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scheduleData.days.map((d) => (
              <div key={d.day} className="rounded-2xl card-surface p-4 space-y-2.5">
                <div className="text-xs font-mono font-bold text-[#b5ff1a]">DAY {d.day}</div>
                <div className="space-y-2">
                  {d.items.map((it) => (
                    <div key={it.name} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-sky-400">{it.subject}</span>
                        <span className="text-slate-400">{it.hours} hrs</span>
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5">{it.name}</div>
                      <div className="text-[11px] text-slate-400">{it.teacher}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: LIBRARY */}
      {activeTab === 'library' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-2.5">
            {FREE_RESOURCES.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setActiveDocId(doc.id)}
                className={`w-full text-left p-4 rounded-2xl border cursor-pointer transition ${
                  doc.id === activeDoc.id
                    ? 'card-surface border-[#b5ff1a]'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-[#b5ff1a]">{doc.category}</span>
                  <span className="text-slate-400">{doc.pages} pages · Free</span>
                </div>
                <div className="text-sm font-bold text-white mt-1">{doc.title}</div>
                <p className="text-xs text-slate-400 mt-1">{doc.summary}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-2xl card-surface p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono text-[#b5ff1a]">{activeDoc.subject} · {activeDoc.category}</span>
                <h3 className="text-lg font-bold text-white">{activeDoc.title}</h3>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => downloadMarkdown(activeDoc.title, activeDoc.contentMarkdown)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#b5ff1a] text-[#060d1f] font-bold text-xs cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download .MD
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white cursor-pointer"
                >
                  Print PDF
                </button>
              </div>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs text-slate-200 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
              {activeDoc.contentMarkdown}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
