import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookmarkPlus,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Send,
  XCircle
} from 'lucide-react';
import { CHAPTERS } from '../data/curriculum';
import { QUESTIONS, TEST_PAPERS } from '../data/questions';
import { useApp } from '../context/AppContext';
import type { PaletteStatus, Question, Subject, TestAttempt } from '../types/jee';

interface CbtSimulatorProps {
  testId: string;
  customQuestionIds: string[] | null;
  onExit: () => void;
}

const normalizeNumeric = (v: string) => v.trim().replace(/\s+/g, '');

const isQuestionCorrect = (q: Question, userAns: string | undefined): boolean => {
  if (!userAns || !userAns.trim()) return false;
  if (q.type === 'MultiCorrect') {
    const expected = q.correctAnswer.split(',').sort().join(',');
    const actual = userAns.split(',').filter(Boolean).sort().join(',');
    return expected === actual;
  }
  if (q.type === 'Numerical') {
    const a = Number(normalizeNumeric(userAns));
    const b = Number(normalizeNumeric(q.correctAnswer));
    if (!Number.isNaN(a) && !Number.isNaN(b)) {
      return Math.abs(a - b) < 0.01;
    }
    return normalizeNumeric(userAns) === normalizeNumeric(q.correctAnswer);
  }
  return userAns === q.correctAnswer;
};

export const CbtSimulator: React.FC<CbtSimulatorProps> = ({ testId, customQuestionIds, onExit }) => {
  const { recordTestAttempt, addMistake } = useApp();

  const paper = useMemo(
    () =>
      TEST_PAPERS.find((p) => p.id === testId) ?? {
        id: testId,
        title: 'Custom Built Test (Free)',
        exam: 'JEE Main' as const,
        category: 'Chapter Test' as const,
        durationMin: Math.max(10, (customQuestionIds?.length ?? 6) * 3),
        questionIds: customQuestionIds ?? QUESTIONS.slice(0, 6).map((q) => q.id),
        description: 'Custom Practice Paper'
      },
    [testId, customQuestionIds]
  );

  const questions = useMemo(() => {
    const ids = customQuestionIds ?? paper.questionIds;
    return ids.map((id) => QUESTIONS.find((q) => q.id === id)).filter((q): q is Question => Boolean(q));
  }, [paper, customQuestionIds]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>(() =>
    questions[0] ? { [questions[0].id]: true } : {}
  );
  const [secondsLeft, setSecondsLeft] = useState(paper.durationMin * 60);
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<TestAttempt | null>(null);
  const [savedMistakeIds, setSavedMistakeIds] = useState<Record<string, boolean>>({});
  const [subjectFilter, setSubjectFilter] = useState<'All' | Subject>('All');

  const currentQuestion = questions[currentIdx];

  useEffect(() => {
    if (submittedAttempt) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
      if (currentQuestion) {
        setQuestionTimes((prev) => ({
          ...prev,
          [currentQuestion.id]: (prev[currentQuestion.id] ?? 0) + 1
        }));
      }
    }, 1000);
    return () => clearInterval(id);
  }, [submittedAttempt, currentQuestion]);

  const goToIndex = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    const targetQ = questions[idx];
    setCurrentIdx(idx);
    setVisited((prev) => ({ ...prev, [targetQ.id]: true }));
  };

  const getStatus = (q: Question): PaletteStatus => {
    const hasAns = Boolean(responses[q.id]?.trim());
    const isMarked = Boolean(marked[q.id]);
    const isVisited = Boolean(visited[q.id]);
    if (hasAns && isMarked) return 'answered-marked';
    if (isMarked) return 'marked-review';
    if (hasAns) return 'answered';
    if (isVisited) return 'not-answered';
    return 'not-visited';
  };

  const handleSelectOption = (q: Question, optIdx: number) => {
    if (q.type === 'MultiCorrect') {
      const prevParts = (responses[q.id] ?? '').split(',').filter(Boolean);
      const key = String(optIdx);
      const next = prevParts.includes(key)
        ? prevParts.filter((p) => p !== key)
        : [...prevParts, key];
      setResponses((r) => ({ ...r, [q.id]: next.join(',') }));
    } else {
      setResponses((r) => ({ ...r, [q.id]: String(optIdx) }));
    }
  };

  const handleSubmit = () => {
    if (submittedAttempt) return;
    let score = 0;
    let maxScore = 0;
    let attempted = 0;
    let correct = 0;
    let wrong = 0;

    const subjectBreakdown: TestAttempt['subjectBreakdown'] = {
      Physics: { score: 0, max: 0, correct: 0, wrong: 0 },
      Chemistry: { score: 0, max: 0, correct: 0, wrong: 0 },
      Mathematics: { score: 0, max: 0, correct: 0, wrong: 0 }
    };

    questions.forEach((q) => {
      maxScore += q.marking.positive;
      subjectBreakdown[q.subject].max += q.marking.positive;
      const ans = responses[q.id];
      if (ans && ans.trim()) {
        attempted += 1;
        if (isQuestionCorrect(q, ans)) {
          correct += 1;
          score += q.marking.positive;
          subjectBreakdown[q.subject].score += q.marking.positive;
          subjectBreakdown[q.subject].correct += 1;
        } else {
          wrong += 1;
          score -= q.marking.negative;
          subjectBreakdown[q.subject].score -= q.marking.negative;
          subjectBreakdown[q.subject].wrong += 1;
        }
      }
    });

    const attempt: TestAttempt = {
      id: `att-${Date.now()}`,
      testId: paper.id,
      testTitle: paper.title,
      exam: paper.exam,
      completedAt: new Date().toISOString(),
      totalQuestions: questions.length,
      attempted,
      correct,
      wrong,
      score,
      maxScore,
      accuracyPct: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
      timeTakenSec: paper.durationMin * 60 - secondsLeft,
      subjectBreakdown,
      responses,
      questionTimes
    };

    recordTestAttempt(attempt);
    setSubmittedAttempt(attempt);
  };

  if (!currentQuestion && !submittedAttempt) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-slate-300">No questions matched this test configuration.</p>
        <button onClick={onExit} className="px-4 py-2 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-bold cursor-pointer">
          Back to Learn
        </button>
      </div>
    );
  }

  // POST-TEST "TEST IQ" REPORT SCREEN
  if (submittedAttempt) {
    const pct = submittedAttempt.maxScore > 0
      ? Math.max(0, Math.round((submittedAttempt.score / submittedAttempt.maxScore) * 100))
      : 0;
    const estPercentile = Math.min(99.9, Math.max(55, Number((58 + pct * 0.415).toFixed(1))));

    return (
      <div className="space-y-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase text-[#b5ff1a]">Test IQ Analysis · Unlocked Free</p>
            <h2 className="text-2xl font-extrabold text-white">{submittedAttempt.testTitle}</h2>
          </div>
          <button
            onClick={onExit}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm font-semibold text-white hover:border-[#b5ff1a] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Tests
          </button>
        </div>

        {/* Score KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className="rounded-2xl card-surface p-4 border-[#b5ff1a]/40">
            <div className="text-xs text-slate-400">Net Score</div>
            <div className="text-3xl font-extrabold font-mono text-[#b5ff1a]">
              {submittedAttempt.score}
              <span className="text-base text-slate-400">/{submittedAttempt.maxScore}</span>
            </div>
          </div>
          <div className="rounded-2xl card-surface p-4">
            <div className="text-xs text-slate-400">Accuracy</div>
            <div className="text-3xl font-extrabold font-mono text-white">{submittedAttempt.accuracyPct}%</div>
          </div>
          <div className="rounded-2xl card-surface p-4">
            <div className="text-xs text-slate-400">Correct / Wrong</div>
            <div className="text-2xl font-extrabold font-mono text-white">
              <span className="text-emerald-400">{submittedAttempt.correct}</span> /{' '}
              <span className="text-rose-400">{submittedAttempt.wrong}</span>
            </div>
          </div>
          <div className="rounded-2xl card-surface p-4">
            <div className="text-xs text-slate-400">Time Taken</div>
            <div className="text-2xl font-extrabold font-mono text-sky-300">
              {Math.floor(submittedAttempt.timeTakenSec / 60)}m {submittedAttempt.timeTakenSec % 60}s
            </div>
          </div>
          <div className="rounded-2xl card-surface p-4">
            <div className="text-xs text-slate-400">Est. Percentile</div>
            <div className="text-2xl font-extrabold font-mono text-amber-400">{estPercentile}%ile</div>
          </div>
        </div>

        {/* Subject Breakdown */}
        <div className="rounded-2xl card-surface p-5 space-y-3">
          <h3 className="text-base font-bold text-white">Subject-Wise Test IQ Breakdown</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {(['Physics', 'Chemistry', 'Mathematics'] as Subject[]).map((subj) => {
              const s = submittedAttempt.subjectBreakdown[subj];
              if (s.max === 0) return null;
              const barPct = Math.max(0, Math.round((s.score / s.max) * 100));
              return (
                <div key={subj} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-sm font-semibold">
                    <span className="text-white">{subj}</span>
                    <span className="font-mono text-[#b5ff1a]">
                      {s.score}/{s.max}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-[#b5ff1a] rounded-full" style={{ width: `${barPct}%` }} />
                  </div>
                  <div className="text-xs text-slate-400 font-mono">
                    {s.correct} right · {s.wrong} wrong
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-white">Worked Solutions &amp; One-Click Mistakes Journal</h3>
          {questions.map((q, idx) => {
            const userAns = submittedAttempt.responses[q.id];
            const isCorrect = isQuestionCorrect(q, userAns);
            const isUnattempted = !userAns || !userAns.trim();
            const ch = CHAPTERS.find((c) => c.id === q.chapterId);

            return (
              <div key={q.id} className="rounded-2xl card-surface p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-white">Q{idx + 1}</span>
                    <span className="text-[#b5ff1a]">{q.subject}</span>
                    <span className="text-slate-400">· {ch?.name}</span>
                    <span className="text-slate-500">· {q.shift}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {isUnattempted ? (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400">
                        <HelpCircle className="w-3.5 h-3.5" /> Unattempted (0)
                      </span>
                    ) : isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Correct (+{q.marking.positive})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-rose-400">
                        <XCircle className="w-3.5 h-3.5" /> Wrong (−{q.marking.negative})
                      </span>
                    )}
                    <button
                      onClick={() => {
                        if (savedMistakeIds[q.id]) return;
                        addMistake({
                          questionId: q.id,
                          chapterName: ch?.name ?? q.subject,
                          subject: q.subject,
                          reason: isUnattempted ? 'Conceptual Gap' : 'Trap / Misread',
                          note: `${q.conceptCluster}: ${q.trapNote}`
                        });
                        setSavedMistakeIds((m) => ({ ...m, [q.id]: true }));
                      }}
                      disabled={Boolean(savedMistakeIds[q.id])}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold disabled:opacity-50 cursor-pointer"
                    >
                      <BookmarkPlus className="w-3.5 h-3.5" />
                      {savedMistakeIds[q.id] ? 'Saved to Mistakes' : 'Save Mistake'}
                    </button>
                  </div>
                </div>

                <p className="text-sm text-white leading-relaxed">{q.prompt}</p>

                <div className="grid sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">Your Answer: </span>
                    <span className={isCorrect ? 'text-emerald-400' : 'text-rose-300'}>
                      {isUnattempted
                        ? '—'
                        : q.options
                        ? userAns
                            .split(',')
                            .map((i) => `${String.fromCharCode(65 + Number(i))}) ${q.options?.[Number(i)] ?? ''}`)
                            .join(', ')
                        : userAns}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
                    <span className="text-slate-400">Correct Answer: </span>
                    <span className="text-emerald-300">
                      {q.options
                        ? q.correctAnswer
                            .split(',')
                            .map((i) => `${String.fromCharCode(65 + Number(i))}) ${q.options?.[Number(i)] ?? ''}`)
                            .join(', ')
                        : q.correctAnswer}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                  <div className="text-xs font-mono text-[#b5ff1a]">Step-by-Step Solution:</div>
                  {q.solutionSteps.map((st, sIdx) => (
                    <p key={sIdx} className="text-xs text-slate-300">
                      {sIdx + 1}. {st}
                    </p>
                  ))}
                  <div className="flex items-start gap-1.5 pt-1 text-xs text-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      <strong>Trap Alert:</strong> {q.trapNote}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // LIVE CBT INTERFACE
  const statusCounts = questions.reduce(
    (acc, q) => {
      acc[getStatus(q)] += 1;
      return acc;
    },
    {
      'not-visited': 0,
      'not-answered': 0,
      answered: 0,
      'marked-review': 0,
      'answered-marked': 0
    } as Record<PaletteStatus, number>
  );

  const visibleIndices = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => subjectFilter === 'All' || q.subject === subjectFilter);

  return (
    <div className="space-y-4 py-2">
      {/* Top CBT Bar */}
      <div className="rounded-2xl card-surface px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-slate-700">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
            title="Exit Exam Screen"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="text-xs font-mono text-[#b5ff1a]">{paper.exam} · Real NTA CBT Screen</div>
            <h2 className="text-sm sm:text-base font-bold text-white">{paper.title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 font-mono text-sm font-bold text-amber-300">
            <Clock className="w-4 h-4" />
            {String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:{String(secondsLeft % 60).padStart(2, '0')}
          </div>
          <button
            onClick={handleSubmit}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-extrabold text-xs sm:text-sm hover:brightness-105 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Submit Test
          </button>
        </div>
      </div>

      {/* Main Split View */}
      <div className="grid lg:grid-cols-12 gap-4">
        {/* Left Question Area */}
        <div className="lg:col-span-8 rounded-2xl card-surface p-5 flex flex-col justify-between min-h-[460px] space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-[#b5ff1a]/15 text-[#b5ff1a] font-bold">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span className="px-2 py-1 rounded bg-slate-900 text-slate-300">{currentQuestion.subject}</span>
                <span className="px-2 py-1 rounded bg-slate-900 text-slate-400">{currentQuestion.type}</span>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Marking: <span className="text-emerald-400">+{currentQuestion.marking.positive}</span> /{' '}
                <span className="text-rose-400">−{currentQuestion.marking.negative}</span>
              </span>
            </div>

            <p className="text-base text-white leading-relaxed font-medium">{currentQuestion.prompt}</p>

            {/* Answer Input */}
            {currentQuestion.options ? (
              <div className="space-y-2.5 pt-2">
                {currentQuestion.options.map((opt, oIdx) => {
                  const selectedParts = (responses[currentQuestion.id] ?? '').split(',').filter(Boolean);
                  const isSelected = selectedParts.includes(String(oIdx));
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(currentQuestion, oIdx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition flex items-center gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#b5ff1a]/15 border-[#b5ff1a] text-white'
                          : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-600'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                          isSelected ? 'bg-[#b5ff1a] text-[#060d1f]' : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span className="text-sm">{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3 pt-2 max-w-sm">
                <label className="text-xs font-mono text-slate-400 block">
                  Enter Numerical Value (NTA Integer / Decimal):
                </label>
                <input
                  type="text"
                  value={responses[currentQuestion.id] ?? ''}
                  onChange={(e) =>
                    setResponses((r) => ({ ...r, [currentQuestion.id]: e.target.value }))
                  }
                  placeholder="Type numeric value..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 font-mono text-base text-[#b5ff1a] focus:outline-none focus:border-[#b5ff1a]"
                />
                <div className="grid grid-cols-4 gap-1.5">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '.', '-'].map((k) => (
                    <button
                      key={k}
                      onClick={() =>
                        setResponses((r) => ({
                          ...r,
                          [currentQuestion.id]: (r[currentQuestion.id] ?? '') + k
                        }))
                      }
                      className="py-2 rounded-lg bg-slate-900 border border-slate-800 font-mono text-sm text-white hover:border-[#b5ff1a] cursor-pointer"
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* NTA Bottom Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-800">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setResponses((r) => ({ ...r, [currentQuestion.id]: '' }))}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
              >
                Clear Response
              </button>
              <button
                onClick={() => {
                  setMarked((m) => ({ ...m, [currentQuestion.id]: !m[currentQuestion.id] }));
                  if (currentIdx < questions.length - 1) goToIndex(currentIdx + 1);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-500/20 border border-purple-500/40 text-xs font-semibold text-purple-200 hover:bg-purple-500/30 cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" /> Mark for Review &amp; Next
              </button>
            </div>

            <div className="flex gap-2">
              <button
                disabled={currentIdx === 0}
                onClick={() => goToIndex(currentIdx - 1)}
                className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 disabled:opacity-40 cursor-pointer"
              >
                ← Prev
              </button>
              <button
                onClick={() => {
                  if (currentIdx < questions.length - 1) goToIndex(currentIdx + 1);
                  else handleSubmit();
                }}
                className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:brightness-105 cursor-pointer"
              >
                {currentIdx < questions.length - 1 ? 'Save & Next →' : 'Save & Submit'}
              </button>
            </div>
          </div>
        </div>

        {/* Right NTA Palette */}
        <div className="lg:col-span-4 rounded-2xl card-surface p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Question Palette</h3>
            <span className="text-xs font-mono text-slate-400">
              {statusCounts.answered + statusCounts['answered-marked']}/{questions.length} Answered
            </span>
          </div>

          <div className="flex flex-wrap gap-1">
            {(['All', 'Physics', 'Chemistry', 'Mathematics'] as const).map((sf) => (
              <button
                key={sf}
                onClick={() => setSubjectFilter(sf)}
                className={`px-2 py-1 rounded-lg text-[11px] font-mono cursor-pointer ${
                  subjectFilter === sf
                    ? 'bg-[#b5ff1a] text-[#060d1f] font-bold'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {sf}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-5 gap-2">
            {visibleIndices.map(({ q, idx }) => {
              const st = getStatus(q);
              const active = idx === currentIdx;
              const style =
                st === 'answered'
                  ? 'bg-emerald-500/25 border-emerald-500 text-emerald-200'
                  : st === 'not-answered'
                  ? 'bg-rose-500/25 border-rose-500 text-rose-200'
                  : st === 'marked-review'
                  ? 'bg-purple-500/25 border-purple-400 text-purple-200'
                  : st === 'answered-marked'
                  ? 'bg-purple-600/40 border-[#b5ff1a] text-white'
                  : 'bg-slate-900 border-slate-700 text-slate-400';
              return (
                <button
                  key={q.id}
                  onClick={() => goToIndex(idx)}
                  className={`h-9 rounded-lg border font-mono text-xs font-bold cursor-pointer ${style} ${
                    active ? 'ring-2 ring-white' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500/40 border border-emerald-500" />
              Answered ({statusCounts.answered})
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500/40 border border-rose-500" />
              Not Answered ({statusCounts['not-answered']})
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-purple-500/40 border border-purple-400" />
              Marked ({statusCounts['marked-review']})
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-900 border border-slate-700" />
              Not Visited ({statusCounts['not-visited']})
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
