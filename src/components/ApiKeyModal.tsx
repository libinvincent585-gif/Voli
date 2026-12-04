import React, { useState, useEffect } from 'react';
import { X, LogIn, LogOut, KeyRound, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';
import { User } from '../firebase';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  serverKeyConfigured?: boolean;
  onSave: (key: string) => void;
  user: User | null;
  onGoogleLogin: () => Promise<void>;
  onGoogleLogout: () => Promise<void>;
  authBusy?: boolean;
  authError?: string | null;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose,
  apiKey,
  serverKeyConfigured = false,
  onSave,
  user,
  onGoogleLogin,
  onGoogleLogout,
  authBusy = false,
  authError = null,
}) => {
  const [inputKey, setInputKey] = useState(apiKey);

  useEffect(() => {
    setInputKey(apiKey);
  }, [apiKey, isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(inputKey.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4 font-sans">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md max-h-[92dvh] overflow-y-auto p-5 sm:p-6 shadow-2xl text-slate-100 relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-indigo-400" />
            Google Account & Gemini API Key
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Sign in with Google to auto-save your personal free Gemini key & sync your saved history across sessions.
          </p>
        </div>

        {/* Google Login Card */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          {user ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User'} className="w-9 h-9 rounded-full border border-indigo-500/40" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                    {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate">{user.displayName || 'Signed In User'}</div>
                  <div className="text-[11px] text-emerald-400 truncate flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" /> {user.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onGoogleLogout}
                disabled={authBusy}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-600/20 border border-slate-700 hover:border-rose-500/40 text-xs text-slate-200 transition-colors shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="text-xs text-slate-300">
                Connect your Google account so Voli automatically loads your personal API key and cloud history whenever you log in.
              </div>
              <button
                type="button"
                onClick={onGoogleLogin}
                disabled={authBusy}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs shadow transition-all disabled:opacity-50"
              >
                <LogIn className="w-4 h-4 text-indigo-600" />
                <span>{authBusy ? 'Connecting Google Account...' : 'Sign in with Google'}</span>
              </button>
            </div>
          )}

          {authError && (
            <div className="text-[11px] text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg p-2">
              {authError}
            </div>
          )}
        </div>

        {/* Personal Gemini API Key Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-slate-300">
                Your Free Gemini API Key {user ? '(Auto-activated for your account)' : ''}
              </label>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-indigo-400 hover:text-indigo-300"
              >
                Get free key <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <input
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors font-mono"
            />
          </div>

          {serverKeyConfigured && (
            <div className="text-xs text-emerald-300 bg-emerald-500/15 border border-emerald-500/35 rounded-xl p-3 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              <span>
                Server / Vercel Environment <strong>GEMINI_API_KEY</strong> is Live & Active. All ~80 experts run live AI automatically even without a personal key below.
              </span>
            </div>
          )}

          <div className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
            <span>
              Your personal API key stays private in your browser (bound to your signed-in Google account when logged in). If blank, Voli uses the live server environment key when configured.
            </span>
          </div>

          <div className="flex justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-lg shadow-indigo-600/30"
            >
              Save & Activate Key
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
