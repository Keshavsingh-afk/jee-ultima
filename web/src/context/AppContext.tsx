import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from '../data/curriculum';
import { INITIAL_COMMUNITY_POSTS } from '../data/resources';
import type {
  ArenaResult,
  CommunityPost,
  DailyTrifecta,
  FocusSession,
  Language,
  MistakeNote,
  PlannerStages,
  SpaceId,
  Subject,
  TestAttempt
} from '../types/jee';

interface PersistedState {
  language: Language;
  examTargetDate: string;
  targetExam: 'JEE Main 2027' | 'JEE Advanced 2027';
  planner: Record<string, PlannerStages>;
  testAttempts: TestAttempt[];
  mistakes: MistakeNote[];
  focusSessions: FocusSession[];
  arenaResults: ArenaResult[];
  arenaRating: number;
  communityPosts: CommunityPost[];
  dailyTrifecta: DailyTrifecta;
  seasonXp: number;
  streakDays: number;
}

const STORAGE_KEY = 'padhofree_state_v1';

const todayIso = () => new Date().toISOString().slice(0, 10);

const buildDefaultPlanner = (): Record<string, PlannerStages> => {
  const map: Record<string, PlannerStages> = {};
  CHAPTERS.forEach((ch, idx) => {
    map[ch.id] = {
      theory: idx < 4,
      dpp: idx < 3,
      pyqs: idx < 2,
      rev1: idx === 0,
      rev2: false
    };
  });
  return map;
};

const defaultState = (): PersistedState => ({
  language: 'en',
  examTargetDate: '2027-01-22',
  targetExam: 'JEE Main 2027',
  planner: buildDefaultPlanner(),
  testAttempts: [],
  mistakes: [
    {
      id: 'm-seed-1',
      questionId: 'q-phy-7',
      chapterName: 'Thermodynamics & KTG',
      subject: 'Physics',
      reason: 'Trap / Misread',
      note: 'Forgot to convert 327 °C and 27 °C to Kelvin before computing Carnot efficiency η = 1 − T_c/T_h.',
      createdAt: todayIso(),
      resolved: false
    },
    {
      id: 'm-seed-2',
      questionId: 'q-che-6',
      chapterName: 'd & f-Block Elements',
      subject: 'Chemistry',
      reason: 'Conceptual Gap',
      note: 'KMnO₄ oxidises I⁻ to I₂ in acidic medium, but to IO₃⁻ in neutral / faintly alkaline medium.',
      createdAt: todayIso(),
      resolved: false
    }
  ],
  focusSessions: [
    {
      id: 'fs-seed-1',
      subject: 'Physics',
      chapterName: 'Modern Physics & Dual Nature',
      minutes: 25,
      completedAt: new Date(Date.now() - 86400000).toISOString()
    }
  ],
  arenaResults: [],
  arenaRating: 1042,
  communityPosts: INITIAL_COMMUNITY_POSTS,
  dailyTrifecta: {
    pyqsSolvedToday: 5,
    focusMinutesToday: 0,
    arenaDuelsToday: 0,
    lastResetDate: todayIso()
  },
  seasonXp: 420,
  streakDays: 3
});

export interface AppContextValue {
  space: SpaceId;
  subTab: string;
  navigate: (space: SpaceId, subTab?: string) => void;
  language: Language;
  toggleLanguage: () => void;
  state: PersistedState;
  setTargetConfig: (exam: 'JEE Main 2027' | 'JEE Advanced 2027', date: string) => void;
  togglePlannerStage: (chapterId: string, stage: keyof PlannerStages) => void;
  recordTestAttempt: (attempt: TestAttempt) => void;
  addMistake: (mistake: Omit<MistakeNote, 'id' | 'createdAt' | 'resolved'>) => void;
  toggleMistakeResolved: (id: string) => void;
  deleteMistake: (id: string) => void;
  addFocusSession: (subject: Subject, chapterName: string, minutes: number) => void;
  recordArenaResult: (mode: ArenaResult['mode'], score: number, total: number) => ArenaResult;
  addCommunityPost: (post: Omit<CommunityPost, 'id' | 'upvotes' | 'replies' | 'createdAt'>) => void;
  upvotePost: (id: string) => void;
  replyToPost: (postId: string, author: string, text: string) => void;
  incrementDailyPyq: (count?: number) => void;
  activeTestPaperId: string | null;
  customQuestionIds: string[] | null;
  launchTest: (testId: string, customIds?: string[]) => void;
  closeTest: () => void;
  sixAxisRatings: {
    learn: number;
    planFocus: number;
    community: number;
    arena: number;
    resources: number;
    consistency: number;
    overall: number;
  };
  exportBackup: () => string;
  importBackup: (json: string) => boolean;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [space, setSpace] = useState<SpaceId>('home');
  const [subTab, setSubTab] = useState<string>('default');
  const [activeTestPaperId, setActiveTestPaperId] = useState<string | null>(null);
  const [customQuestionIds, setCustomQuestionIds] = useState<string[] | null>(null);

  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw) as PersistedState;
      const today = todayIso();
      if (parsed.dailyTrifecta?.lastResetDate !== today) {
        parsed.dailyTrifecta = {
          pyqsSolvedToday: 0,
          focusMinutesToday: 0,
          arenaDuelsToday: 0,
          lastResetDate: today
        };
      }
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota issues in restricted browsing modes
    }
  }, [state]);

  const navigate = (nextSpace: SpaceId, nextSubTab = 'default') => {
    setSpace(nextSpace);
    setSubTab(nextSubTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setState((prev) => ({ ...prev, language: prev.language === 'en' ? 'hi' : 'en' }));
  };

  const setTargetConfig = (targetExam: 'JEE Main 2027' | 'JEE Advanced 2027', examTargetDate: string) => {
    setState((prev) => ({ ...prev, targetExam, examTargetDate }));
  };

  const togglePlannerStage = (chapterId: string, stage: keyof PlannerStages) => {
    setState((prev) => {
      const current = prev.planner[chapterId] ?? {
        theory: false,
        dpp: false,
        pyqs: false,
        rev1: false,
        rev2: false
      };
      const nextVal = !current[stage];
      return {
        ...prev,
        seasonXp: prev.seasonXp + (nextVal ? 25 : 0),
        planner: {
          ...prev.planner,
          [chapterId]: { ...current, [stage]: nextVal }
        }
      };
    });
  };

  const recordTestAttempt = (attempt: TestAttempt) => {
    setState((prev) => ({
      ...prev,
      testAttempts: [attempt, ...prev.testAttempts],
      seasonXp: prev.seasonXp + 120 + attempt.correct * 10,
      dailyTrifecta: {
        ...prev.dailyTrifecta,
        pyqsSolvedToday: prev.dailyTrifecta.pyqsSolvedToday + attempt.attempted
      }
    }));
  };

  const incrementDailyPyq = (count = 1) => {
    setState((prev) => ({
      ...prev,
      seasonXp: prev.seasonXp + count * 15,
      dailyTrifecta: {
        ...prev.dailyTrifecta,
        pyqsSolvedToday: prev.dailyTrifecta.pyqsSolvedToday + count
      }
    }));
  };

  const addMistake = (mistake: Omit<MistakeNote, 'id' | 'createdAt' | 'resolved'>) => {
    setState((prev) => ({
      ...prev,
      seasonXp: prev.seasonXp + 20,
      mistakes: [
        {
          ...mistake,
          id: `m-${Date.now()}`,
          createdAt: todayIso(),
          resolved: false
        },
        ...prev.mistakes
      ]
    }));
  };

  const toggleMistakeResolved = (id: string) => {
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.map((m) => (m.id === id ? { ...m, resolved: !m.resolved } : m))
    }));
  };

  const deleteMistake = (id: string) => {
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.id !== id)
    }));
  };

  const addFocusSession = (subject: Subject, chapterName: string, minutes: number) => {
    setState((prev) => ({
      ...prev,
      seasonXp: prev.seasonXp + minutes * 4,
      focusSessions: [
        {
          id: `fs-${Date.now()}`,
          subject,
          chapterName,
          minutes,
          completedAt: new Date().toISOString()
        },
        ...prev.focusSessions
      ],
      dailyTrifecta: {
        ...prev.dailyTrifecta,
        focusMinutesToday: prev.dailyTrifecta.focusMinutesToday + minutes
      }
    }));
  };

  const recordArenaResult = (mode: ArenaResult['mode'], score: number, total: number): ArenaResult => {
    const accuracy = total > 0 ? score / total : 0;
    const ratingDelta = accuracy >= 0.7 ? 14 + score : accuracy >= 0.4 ? 4 : -8;
    const nextRating = Math.max(800, state.arenaRating + ratingDelta);
    const result: ArenaResult = {
      id: `ar-${Date.now()}`,
      mode,
      score,
      total,
      ratingDelta,
      newRating: nextRating,
      playedAt: new Date().toISOString()
    };
    setState((prev) => ({
      ...prev,
      arenaRating: nextRating,
      arenaResults: [result, ...prev.arenaResults],
      seasonXp: prev.seasonXp + 50 + score * 5,
      dailyTrifecta: {
        ...prev.dailyTrifecta,
        arenaDuelsToday: prev.dailyTrifecta.arenaDuelsToday + 1
      }
    }));
    return result;
  };

  const addCommunityPost = (post: Omit<CommunityPost, 'id' | 'upvotes' | 'replies' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      seasonXp: prev.seasonXp + 30,
      communityPosts: [
        {
          ...post,
          id: `post-${Date.now()}`,
          upvotes: 1,
          upvoted: true,
          replies: [],
          createdAt: 'Just now'
        },
        ...prev.communityPosts
      ]
    }));
  };

  const upvotePost = (id: string) => {
    setState((prev) => ({
      ...prev,
      communityPosts: prev.communityPosts.map((p) => {
        if (p.id !== id) return p;
        const nextUpvoted = !p.upvoted;
        return { ...p, upvoted: nextUpvoted, upvotes: p.upvotes + (nextUpvoted ? 1 : -1) };
      })
    }));
  };

  const replyToPost = (postId: string, author: string, text: string) => {
    if (!text.trim()) return;
    setState((prev) => ({
      ...prev,
      seasonXp: prev.seasonXp + 20,
      communityPosts: prev.communityPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                { id: `rep-${Date.now()}`, author, text: text.trim(), createdAt: 'Just now' }
              ]
            }
          : p
      )
    }));
  };

  const launchTest = (testId: string, customIds?: string[]) => {
    setActiveTestPaperId(testId);
    setCustomQuestionIds(customIds ?? null);
    setSpace('learn');
    setSubTab('cbt');
  };

  const closeTest = () => {
    setActiveTestPaperId(null);
    setCustomQuestionIds(null);
  };

  const sixAxisRatings = useMemo(() => {
    const completedStages = Object.values(state.planner).reduce(
      (acc, st) => acc + Number(st.theory) + Number(st.dpp) + Number(st.pyqs) + Number(st.rev1) + Number(st.rev2),
      0
    );
    const totalMinutes = state.focusSessions.reduce((a, s) => a + s.minutes, 0);
    const learn = 1000 + state.testAttempts.length * 45 + state.dailyTrifecta.pyqsSolvedToday * 4;
    const planFocus = 1000 + completedStages * 12 + Math.floor(totalMinutes / 5) * 6;
    const community = 1000 + Math.max(0, state.communityPosts.length - 3) * 35;
    const arena = state.arenaRating;
    const resources = 1000 + completedStages * 5;
    const consistency = 1000 + state.streakDays * 25 + Math.floor(state.seasonXp / 100) * 8;
    const overall = Math.round((learn + planFocus + community + arena + resources + consistency) / 6);
    return { learn, planFocus, community, arena, resources, consistency, overall };
  }, [state]);

  const exportBackup = () => JSON.stringify(state, null, 2);

  const importBackup = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json) as PersistedState;
      if (!parsed || typeof parsed !== 'object' || !parsed.planner) return false;
      setState({ ...defaultState(), ...parsed });
      return true;
    } catch {
      return false;
    }
  };

  const resetAllData = () => {
    setState(defaultState());
  };

  return (
    <AppContext.Provider
      value={{
        space,
        subTab,
        navigate,
        language: state.language,
        toggleLanguage,
        state,
        setTargetConfig,
        togglePlannerStage,
        recordTestAttempt,
        addMistake,
        toggleMistakeResolved,
        deleteMistake,
        addFocusSession,
        recordArenaResult,
        addCommunityPost,
        upvotePost,
        replyToPost,
        incrementDailyPyq,
        activeTestPaperId,
        customQuestionIds,
        launchTest,
        closeTest,
        sixAxisRatings,
        exportBackup,
        importBackup,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
