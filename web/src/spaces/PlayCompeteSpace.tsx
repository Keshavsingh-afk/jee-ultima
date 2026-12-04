import React, { useEffect, useState } from 'react';
import { Award, Flame, Gamepad2, Play, Shield, Trophy, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ArenaResult } from '../types/jee';

interface DuelQuestion {
  prompt: string;
  options: string[];
  correctIdx: number;
}

const generateDuelQuestions = (mode: ArenaResult['mode']): DuelQuestion[] => {
  if (mode === 'Formula Blitz') {
    return [
      { prompt: 'hc in eV·nm (standard NTA value)', options: ['1240', '1042', '931.5', '6.62'], correctIdx: 0 },
      { prompt: 'Rolling solid sphere acceleration on θ incline', options: ['(5/7) g sinθ', '(2/3) g sinθ', '(1/2) g sinθ', '(3/5) g sinθ'], correctIdx: 0 },
      { prompt: 'Bond order of O₂⁺ ion', options: ['1.5', '2.0', '2.5', '3.0'], correctIdx: 2 },
      { prompt: '∫₀^(π/2) √sinx / (√sinx + √cosx) dx', options: ['π/2', 'π/4', 'π/8', '1'], correctIdx: 1 },
      { prompt: '1 amu energy equivalent (MeV)', options: ['511', '931.5', '13.6', '1022'], correctIdx: 1 },
      { prompt: '|adj A| for 3×3 matrix with |A| = 3', options: ['3', '9', '27', '81'], correctIdx: 1 }
    ];
  }
  if (mode === 'Logic & Units') {
    return [
      { prompt: 'Dimensions of ε₀ (Permittivity)', options: ['[M⁻¹L⁻³T⁴A²]', '[ML³T⁻⁴A⁻²]', '[M⁻¹L⁻²T²A²]', '[ML²T⁻²]'], correctIdx: 0 },
      { prompt: 'Which sugar is non-reducing?', options: ['Maltose', 'Lactose', 'Fructose', 'Sucrose'], correctIdx: 3 },
      { prompt: 'Number of π bonds in C₂ molecule', options: ['0', '1', '2', '3'], correctIdx: 2 },
      { prompt: 'First-order t_99.9% / t_50% ratio', options: ['5', '8', '10', '12'], correctIdx: 2 },
      { prompt: 'Only 3d metal with positive E°(M²⁺/M)', options: ['Zn', 'Fe', 'Ni', 'Cu'], correctIdx: 3 },
      { prompt: 'Shortest focal chord length of y² = 4ax', options: ['2a', '4a', '8a', 'a'], correctIdx: 1 }
    ];
  }
  // Speed Math
  return Array.from({ length: 8 }, () => {
    const a = 11 + Math.floor(Math.random() * 19);
    const b = 6 + Math.floor(Math.random() * 14);
    const ans = a * b;
    const decoys = [ans + 10, ans - 8, ans + 4];
    const all = [ans, ...decoys].sort(() => Math.random() - 0.5);
    return {
      prompt: `${a} × ${b} = ?`,
      options: all.map(String),
      correctIdx: all.indexOf(ans)
    };
  });
};

export const PlayCompeteSpace: React.FC = () => {
  const { state, sixAxisRatings, recordArenaResult } = useApp();
  const [mode, setMode] = useState<ArenaResult['mode']>('Speed Math');
  const [playing, setPlaying] = useState(false);
  const [questions, setQuestions] = useState<DuelQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [secLeft, setSecLeft] = useState(45);
  const [lastResult, setLastResult] = useState<ArenaResult | null>(null);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setSecLeft((s) => {
        if (s <= 1) {
          setPlaying(false);
          const res = recordArenaResult(mode, score, questions.length);
          setLastResult(res);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, mode, score, questions.length, recordArenaResult]);

  const startDuel = (selectedMode: ArenaResult['mode']) => {
    const qs = generateDuelQuestions(selectedMode);
    setMode(selectedMode);
    setQuestions(qs);
    setQIdx(0);
    setScore(0);
    setSecLeft(45);
    setLastResult(null);
    setPlaying(true);
  };

  const answerDuel = (idx: number) => {
    const current = questions[qIdx];
    const nextScore = idx === current.correctIdx ? score + 1 : score;
    setScore(nextScore);
    if (qIdx + 1 >= questions.length) {
      setPlaying(false);
      const res = recordArenaResult(mode, nextScore, questions.length);
      setLastResult(res);
    } else {
      setQIdx(qIdx + 1);
    }
  };

  const leagueName =
    sixAxisRatings.overall >= 1600
      ? 'Grandmaster'
      : sixAxisRatings.overall >= 1300
      ? 'Expert'
      : sixAxisRatings.overall >= 1100
      ? 'Specialist'
      : 'Pupil';

  const axes = [
    { name: '01 Learn & PYQs', val: sixAxisRatings.learn },
    { name: '02 Plan & Focus', val: sixAxisRatings.planFocus },
    { name: '03 Community', val: sixAxisRatings.community },
    { name: '04 Mind Arena', val: sixAxisRatings.arena },
    { name: '05 Resources', val: sixAxisRatings.resources },
    { name: '06 Consistency (Merit)', val: sixAxisRatings.consistency }
  ];

  return (
    <div className="space-y-8 pb-14 pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-amber-400">
            Space 03 · Play &amp; Compete
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Mind Arena Speed Duels &amp; 6-Axis Merit Rating
          </h1>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold">
          <Trophy className="w-4 h-4" /> Arena Rating: {state.arenaRating} · {leagueName}
        </div>
      </div>

      {/* Arena Stage */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl card-surface p-6 space-y-5 border-amber-500/30">
          {!playing ? (
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-bold text-white">Choose a 45-Second Arena Duel</h2>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                {(['Speed Math', 'Formula Blitz', 'Logic & Units'] as ArenaResult['mode'][]).map((m) => (
                  <button
                    key={m}
                    onClick={() => startDuel(m)}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-[#b5ff1a] text-left space-y-2 cursor-pointer transition"
                  >
                    <Zap className="w-5 h-5 text-[#b5ff1a]" />
                    <div className="text-sm font-bold text-white">{m}</div>
                    <div className="text-[11px] text-slate-400">45s sprint · ELO rated</div>
                    <div className="text-xs font-mono text-[#b5ff1a] flex items-center gap-1 pt-1">
                      <Play className="w-3 h-3 fill-current" /> Play Now
                    </div>
                  </button>
                ))}
              </div>

              {lastResult && (
                <div className="p-4 rounded-xl bg-[#b5ff1a]/10 border border-[#b5ff1a]/40 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-[#b5ff1a]">DUEL COMPLETE · {lastResult.mode}</div>
                    <div className="text-base font-bold text-white">
                      Score: {lastResult.score}/{lastResult.total}
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-sm font-bold text-amber-300">
                      {lastResult.ratingDelta >= 0 ? `+${lastResult.ratingDelta}` : lastResult.ratingDelta} ELO
                    </div>
                    <div className="text-xs text-slate-300">New Rating: {lastResult.newRating}</div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="px-2.5 py-1 rounded bg-amber-500/15 text-amber-300">
                  {mode} · Q{qIdx + 1}/{questions.length}
                </span>
                <span className="text-lg font-extrabold text-[#b5ff1a]">{secLeft}s</span>
              </div>
              <div className="py-4 text-center">
                <h3 className="text-2xl font-extrabold text-white">{questions[qIdx]?.prompt}</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {questions[qIdx]?.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => answerDuel(idx)}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-700 hover:border-[#b5ff1a] text-sm font-mono font-bold text-white cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 6-Axis Merit Profile */}
        <div className="lg:col-span-5 rounded-2xl card-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-[#b5ff1a]">100% MERIT-BASED RATING</span>
              <h3 className="text-lg font-bold text-white">6-Axis Overall: {sixAxisRatings.overall}</h3>
            </div>
            <Award className="w-5 h-5 text-[#b5ff1a]" />
          </div>

          <p className="text-xs text-slate-400">
            Unlike PadhoNa’s paid “Supporter” rating (up to ₹5,999 for 3037 rating), every point here is earned purely through practice and consistency.
          </p>

          <div className="space-y-2.5">
            {axes.map((ax) => {
              const pct = Math.min(100, Math.round(((ax.val - 800) / 1400) * 100));
              return (
                <div key={ax.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-200">{ax.name}</span>
                    <span className="font-mono font-bold text-[#b5ff1a]">{ax.val}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full bg-[#b5ff1a] rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Shield className="w-4 h-4 text-emerald-400" /> Pay-to-Win Boosts
            </span>
            <span className="font-mono text-emerald-400 font-bold">DISABLED FOREVER</span>
          </div>
        </div>
      </div>

      {/* Match History */}
      {state.arenaResults.length > 0 && (
        <div className="rounded-2xl card-surface p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <h3 className="text-base font-bold text-white">Recent Arena Duels</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {state.arenaResults.slice(0, 6).map((ar) => (
              <div key={ar.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs flex justify-between">
                <div>
                  <div className="font-bold text-white">{ar.mode}</div>
                  <div className="text-slate-400 font-mono">
                    {ar.score}/{ar.total} correct
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className={ar.ratingDelta >= 0 ? 'text-[#b5ff1a]' : 'text-rose-400'}>
                    {ar.ratingDelta >= 0 ? `+${ar.ratingDelta}` : ar.ratingDelta}
                  </div>
                  <div className="text-slate-400">{ar.newRating}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
