import React, { useMemo, useState } from 'react';
import { GraduationCap, MessageSquarePlus, Send, ThumbsUp, Users } from 'lucide-react';
import { COUNSELLING_CUTOFFS } from '../data/resources';
import { useApp } from '../context/AppContext';
import type { CommunityPost, Subject } from '../types/jee';

type CommTab = 'feed' | 'josaa';

export const CommunitySpace: React.FC = () => {
  const { subTab, navigate, state, addCommunityPost, upvotePost, replyToPost } = useApp();
  const activeTab: CommTab = (subTab === 'josaa' ? 'josaa' : 'feed') as CommTab;

  // Feed state
  const [postTag, setPostTag] = useState<CommunityPost['tag']>('Doubt');
  const [postSubject, setPostSubject] = useState<Subject | 'General'>('Physics');
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // JoSAA Counselling Explorer state
  const [rankInput, setRankInput] = useState(2500);
  const [category, setCategory] = useState<'GEN' | 'OBC' | 'SC'>('GEN');
  const [instFilter, setInstFilter] = useState<'All' | 'IIT' | 'NIT' | 'IIIT'>('All');

  const eligibleCutoffs = useMemo(() => {
    return COUNSELLING_CUTOFFS.filter((c) => {
      if (instFilter !== 'All' && c.type !== instFilter) return false;
      const close =
        category === 'GEN' ? c.closeRank : category === 'OBC' ? c.obcCloseRank : c.scCloseRank;
      return rankInput <= close * 1.15;
    }).sort((a, b) => a.closeRank - b.closeRank);
  }, [rankInput, category, instFilter]);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postBody.trim()) return;
    addCommunityPost({
      author: 'You (Local Aspirant)',
      tag: postTag,
      subject: postSubject,
      title: postTitle.trim(),
      body: postBody.trim()
    });
    setPostTitle('');
    setPostBody('');
  };

  return (
    <div className="space-y-6 pb-14 pt-6">
      <div>
        <p className="text-xs font-mono uppercase tracking-wider text-purple-400">
          Space 05 · Community &amp; JoSAA Counselling
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Open Study Feed, Notes Sharing &amp; JoSAA Cut-Off Predictor
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => navigate('community', 'feed')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 cursor-pointer ${
            activeTab === 'feed'
              ? 'bg-[#b5ff1a] text-[#060d1f] border-[#b5ff1a]'
              : 'bg-slate-900 text-slate-300 border-slate-800'
          }`}
        >
          <Users className="w-4 h-4" /> Study Feed &amp; Doubts ({state.communityPosts.length})
        </button>
        <button
          onClick={() => navigate('community', 'josaa')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 cursor-pointer ${
            activeTab === 'josaa'
              ? 'bg-[#b5ff1a] text-[#060d1f] border-[#b5ff1a]'
              : 'bg-slate-900 text-slate-300 border-slate-800'
          }`}
        >
          <GraduationCap className="w-4 h-4" /> JoSAA Rank &amp; College Explorer
        </button>
      </div>

      {activeTab === 'feed' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <form
            onSubmit={handleCreatePost}
            className="lg:col-span-4 rounded-2xl card-surface p-5 space-y-3 h-fit"
          >
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <MessageSquarePlus className="w-4 h-4 text-[#b5ff1a]" /> Post Doubt or Study Note
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={postTag}
                onChange={(e) => setPostTag(e.target.value as CommunityPost['tag'])}
                className="px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              >
                <option value="Doubt">Doubt</option>
                <option value="Notes PDF">Notes / Sheet</option>
                <option value="Strategy">Strategy</option>
                <option value="Mock Review">Mock Review</option>
              </select>
              <select
                value={postSubject}
                onChange={(e) => setPostSubject(e.target.value as Subject | 'General')}
                className="px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="General">General</option>
              </select>
            </div>
            <input
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              placeholder="Title (e.g. Doubt in Rotational collision...)"
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
            />
            <textarea
              value={postBody}
              onChange={(e) => setPostBody(e.target.value)}
              rows={4}
              placeholder="Write your question, trick, or summary..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-extrabold text-xs cursor-pointer"
            >
              Publish Locally (+30 XP)
            </button>
          </form>

          <div className="lg:col-span-8 space-y-4">
            {state.communityPosts.map((p) => (
              <div key={p.id} className="rounded-2xl card-surface p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">{p.tag}</span>
                    <span className="text-[#b5ff1a]">{p.subject}</span>
                    <span className="text-slate-400">· {p.author}</span>
                  </div>
                  <span className="text-slate-500">{p.createdAt}</span>
                </div>

                <h3 className="text-base font-bold text-white">{p.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{p.body}</p>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    onClick={() => upvotePost(p.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-mono cursor-pointer ${
                      p.upvoted
                        ? 'bg-[#b5ff1a]/15 text-[#b5ff1a] border-[#b5ff1a]/40'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> {p.upvotes}
                  </button>
                  <span className="text-xs text-slate-400">{p.replies.length} replies</span>
                </div>

                {p.replies.length > 0 && (
                  <div className="space-y-2 pl-3 border-l-2 border-slate-800">
                    {p.replies.map((r) => (
                      <div key={r.id} className="text-xs bg-slate-950/70 p-2.5 rounded-xl">
                        <span className="font-semibold text-[#b5ff1a]">{r.author}: </span>
                        <span className="text-slate-200">{r.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 pt-1">
                  <input
                    value={replyDrafts[p.id] ?? ''}
                    onChange={(e) => setReplyDrafts((d) => ({ ...d, [p.id]: e.target.value }))}
                    placeholder="Add a helpful reply..."
                    className="flex-1 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                  <button
                    onClick={() => {
                      replyToPost(p.id, 'You', replyDrafts[p.id] ?? '');
                      setReplyDrafts((d) => ({ ...d, [p.id]: '' }));
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 text-[#b5ff1a] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3 h-3" /> Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'josaa' && (
        <div className="space-y-4">
          <div className="rounded-2xl card-surface p-5 grid sm:grid-cols-3 gap-4 border-purple-500/30">
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">
                Target / Expected AIR (Category Rank)
              </label>
              <input
                type="number"
                min={1}
                max={200000}
                value={rankInput}
                onChange={(e) => setRankInput(Math.max(1, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 font-mono text-sm text-[#b5ff1a]"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as 'GEN' | 'OBC' | 'SC')}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
              >
                <option value="GEN">General (CRL)</option>
                <option value="OBC">OBC-NCL</option>
                <option value="SC">SC</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Institute Type</label>
              <select
                value={instFilter}
                onChange={(e) => setInstFilter(e.target.value as 'All' | 'IIT' | 'NIT' | 'IIIT')}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
              >
                <option value="All">All (IIT / NIT / IIIT)</option>
                <option value="IIT">IITs Only</option>
                <option value="NIT">NITs Only</option>
                <option value="IIIT">IIITs Only</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {eligibleCutoffs.map((c) => {
              const close =
                category === 'GEN' ? c.closeRank : category === 'OBC' ? c.obcCloseRank : c.scCloseRank;
              const safe = rankInput <= close;
              return (
                <div key={`${c.institute}-${c.branch}`} className="rounded-2xl card-surface p-4 flex justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">{c.type}</span>
                      <span className="text-slate-400">{c.exam}</span>
                      <span className="text-slate-500">· {c.city}</span>
                    </div>
                    <div className="text-base font-bold text-white mt-1">{c.institute}</div>
                    <div className="text-xs text-slate-300">{c.branch}</div>
                  </div>
                  <div className="text-right font-mono shrink-0">
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded ${
                        safe ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {safe ? 'Safe Match' : 'Borderline'}
                    </span>
                    <div className="text-xs text-slate-400 mt-1.5">Close Rank</div>
                    <div className="text-base font-bold text-[#b5ff1a]">{close.toLocaleString()}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
