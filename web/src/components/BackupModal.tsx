import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BackupModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { exportBackup, importBackup, resetAllData } = useApp();
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleDownload = () => {
    const data = exportBackup();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `padhofree-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup JSON downloaded.');
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(exportBackup());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleImport = () => {
    const ok = importBackup(importText);
    setStatusMsg(ok ? 'Progress restored from JSON!' : 'Invalid backup JSON. Please check your paste.');
    if (ok) setImportText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl card-surface border border-slate-700 p-6 space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#b5ff1a]">
              Local-First Privacy · No Account Needed
            </p>
            <h2 className="text-xl font-bold text-white mt-1">Export or Restore Your Study Data</h2>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-300">
          Unlike paid platforms that lock your PYQs, tests, and mistakes behind a login and subscription,
          PadhoFree stores 100% of your progress directly in your browser. Export a snapshot anytime.
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#b5ff1a] text-[#060d1f] font-bold text-sm hover:brightness-105 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Download Backup JSON
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 text-slate-100 font-semibold text-sm border border-slate-700 hover:border-slate-500 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#b5ff1a]" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy JSON'}
          </button>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-mono uppercase text-slate-400">Restore from Backup JSON</label>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={4}
            placeholder="Paste exported JSON here..."
            className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs font-mono text-slate-200 focus:outline-none focus:border-[#b5ff1a]"
          />
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={handleImport}
              disabled={!importText.trim()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Restore Data
            </button>
            <button
              onClick={() => {
                resetAllData();
                setStatusMsg('Reset to fresh starter state.');
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-500/30 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Progress
            </button>
          </div>
          {statusMsg && <p className="text-xs text-[#b5ff1a] font-mono">{statusMsg}</p>}
        </div>
      </div>
    </div>
  );
};
