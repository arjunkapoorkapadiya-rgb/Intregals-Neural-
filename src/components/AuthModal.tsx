import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'signup';
  onClose: () => void;
  onLaunchAi: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
  onLaunchAi,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'login' ? 'Log in to CodeTheCure' : 'Create your CodeTheCure account'}
    >
      <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0a0b0e] p-6 sm:p-8 text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <img src="/code-the-cure.png" alt="CodeTheCure" className="h-8 w-8 object-contain" />
          <span className="text-base font-semibold tracking-tight text-white">CodeTheCure</span>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2.5 text-emerald-400">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <h3 className="text-lg font-semibold text-white">
                {mode === 'login' ? 'Welcome back to CodeTheCure' : 'Your account is ready'}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Signed in as <span className="font-medium text-white">{email}</span>. Your conversations and care team question lists are ready.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                  onLaunchAi();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
              >
                <span>Open CodeTheCure AI</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10"
              >
                Continue browsing
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white">
              {mode === 'login' ? 'Log in to your account' : 'Get started, it’s free'}
            </h2>
            <p className="mt-1.5 text-sm text-white/60">
              {mode === 'login'
                ? 'Access your saved pathology report explanations and care team question lists.'
                : 'Understand your diagnosis, pathology report, or treatment plan in plain language.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-medium text-white/70">Name (optional)</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 focus:border-white/40 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-white/70">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 focus:border-white/40 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-white/35 focus:border-white/40 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
              >
                {mode === 'login' ? 'Log In' : 'Create Free Account'}
              </button>
            </form>

            <div className="mt-4 border-t border-white/10 pt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLaunchAi();
                }}
                className="text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                Or try a conversation immediately — no account needed →
              </button>
            </div>

            <div className="mt-3 text-center text-xs text-white/55">
              {mode === 'login' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className="font-semibold text-white hover:underline"
                  >
                    Sign up free
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="font-semibold text-white hover:underline"
                  >
                    Log in
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
