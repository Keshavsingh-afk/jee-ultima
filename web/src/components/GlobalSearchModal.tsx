import React, { useMemo, useState } from 'react';
import { BookOpen, FileText, FlaskConical, Search, X } from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { TEST_PAPERS } from '../data/questions';
import { useApp } from '../context/AppContext';

export const GlobalSearchModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const { navigate, launchTest } = useApp();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const chapters = CHAPTERS.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.topics.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 6);

    const formulas = CHAPTERS.flatMap((c) =>
      c.formulas.map((f) => ({ ...f, chapterName: c.name, subject: c.subject }))
    )
      .filter((f) => !q || f.title.toLowerCase().includes(q) || f.expression.toLowerCase().includes(q))
      .slice(0, 5);

    const tests = TEST_PAPERS.filter(
      (t) => !q || t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
    ).slice(0, 4);

    return { chapters, formulas, tests };
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-2xl rounded-2xl card-surface border border-slate-700 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800">
          <Search className="w-4 h-4 text-[#b5ff1a]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, formulas, tests, NCERT topics..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-amber-400 mb-2">
              Chapters & NCERT Mapping
            </p>
            <div className="grid sm:grid-cols-2 gap-2">
              {results.chapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => {
                    navigate('learn', 'ncert');
                    onClose();
                  }}
                  className="text-left p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#b5ff1a]/50 cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#b5ff1a] font-mono">{ch.subject}</span>
                    <span className="text-slate-400">{ch.pyqCountRecent} recent PYQs</span>
                  </div>
                  <div className="font-semibold text-sm text-white mt-0.5">{ch.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-amber-400 mb-2">
              Tests & Full Papers (All Unlocked)
            </p>
            <div className="space-y-1.5">
              {results.tests.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    launchTest(t.id);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#b5ff1a]/50 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-[#b5ff1a]" />
                    <div>
                      <div className="text-sm font-medium text-white">{t.title}</div>
                      <div className="text-xs text-slate-400">
                        {t.exam} · {t.questionIds.length} Qs · {t.durationMin} min
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#b5ff1a]">Start Free →</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-amber-400 mb-2">
              Formulas & Flashcards
            </p>
            <div className="space-y-1.5">
              {results.formulas.map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    navigate('learn', 'notes');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-[#b5ff1a]/50 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    {f.subject === 'Chemistry' ? (
                      <FlaskConical className="w-4 h-4 text-amber-400" />
                    ) : (
                      <BookOpen className="w-4 h-4 text-sky-400" />
                    )}
                    <div>
                      <div className="text-xs font-semibold text-white">{f.title}</div>
                      <div className="text-xs font-mono text-[#b5ff1a]">{f.expression}</div>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400">{f.pyqHits} PYQ hits</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
