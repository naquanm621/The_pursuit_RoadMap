import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, User } from 'lucide-react';
import type { AppState } from '../state/useAppState';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';

// 'google': the server requires sign-in; 'guest': sign-in is off (beta).
type Mode = 'checking' | 'google' | 'guest';

export function LoginView({ app }: { app: AppState }) {
  const { signIn, signInAsGuest, loginError } = app;
  const buttonRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('checking');
  const [clientId, setClientId] = useState<string | null>(null);
  const [googleFailed, setGoogleFailed] = useState(false);
  const [guestName, setGuestName] = useState('');

  // The server decides whether sign-in is on (GOOGLE_CLIENT_ID set there),
  // so the UI and API can never disagree.
  useEffect(() => {
    fetch(`${API_BASE_URL}/api/health`)
      .then(res => res.json() as Promise<{ googleClientId?: string | null }>)
      .then(health => {
        if (health.googleClientId) {
          setClientId(health.googleClientId);
          setMode('google');
        } else {
          setMode('guest');
        }
      })
      .catch(() => setMode('guest'));
  }, []);

  // Google's script loads asynchronously (index.html); wait for it, then
  // draw the official "Sign in with Google" button.
  useEffect(() => {
    if (mode !== 'google' || !clientId) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      const gsi = window.google?.accounts.id;
      if (gsi && buttonRef.current) {
        window.clearInterval(timer);
        gsi.initialize({ client_id: clientId, callback: ({ credential }) => signIn(credential) });
        gsi.renderButton(buttonRef.current, {
          theme: 'filled_black',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          width: 320,
        });
      } else if (++tries > 50) {
        window.clearInterval(timer);
        setGoogleFailed(true);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [mode, clientId, signIn]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black"></div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-[450px] p-10 bg-slate-900/40 border border-white/10 rounded-3xl backdrop-blur-3xl shadow-[0_0_100px_rgba(59,130,246,0.15)] text-center">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>

        <h1 className="text-5xl font-black text-white italic tracking-tighter mb-2">IN PURSUIT</h1>
        <p className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.5em] mb-12">Your AI Native Journey</p>

        {mode === 'checking' && (
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Connecting...</p>
        )}

        {mode === 'google' && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Sign in to start your roadmap</p>
            <div ref={buttonRef} className="min-h-[44px] flex justify-center" />
            {googleFailed && (
              <p className="text-red-400 text-[10px] font-bold text-center">
                Google sign-in could not load. Check your connection or ad blocker and refresh.
              </p>
            )}
          </div>
        )}

        {mode === 'guest' && (
          <form
            onSubmit={e => { e.preventDefault(); signInAsGuest(guestName); }}
            className="space-y-6 text-left"
          >
            <div>
              <label htmlFor="guest-name" className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2 ml-1">Your name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
                <input
                  id="guest-name"
                  value={guestName}
                  onChange={e => setGuestName(e.target.value)}
                  placeholder="What should we call you?"
                  maxLength={40}
                  autoComplete="name"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 p-0.5 rounded-2xl group active:scale-95 transition-transform shadow-lg shadow-blue-500/20">
              <div className="bg-slate-900/10 group-hover:bg-transparent py-4 rounded-[14px] flex items-center justify-center gap-3 transition-colors">
                <span className="text-white font-black uppercase tracking-widest text-sm">Start as Guest</span>
                <ArrowRight size={18} className="text-white" />
              </div>
            </button>
          </form>
        )}

        {loginError && <p className="mt-4 text-red-400 text-[10px] font-bold text-center">{loginError}</p>}

        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-[8px] font-bold text-white/30 uppercase tracking-[0.2em]">
            {mode === 'google'
              ? 'Works with any Google account • We only use your name and email'
              : 'Beta • No account needed • Progress resets when you refresh'}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
