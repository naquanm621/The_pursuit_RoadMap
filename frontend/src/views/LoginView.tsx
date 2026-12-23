import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { AppState } from '../state/useAppState';

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;

export function LoginView({ app }: { app: AppState }) {
  const { signIn, loginError } = app;
  const buttonRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>(
    CLIENT_ID ? 'loading' : 'unavailable',
  );

  // Google's script loads asynchronously (index.html); wait for it, then
  // draw the official "Sign in with Google" button.
  useEffect(() => {
    if (!CLIENT_ID) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      const gsi = window.google?.accounts.id;
      if (gsi && buttonRef.current) {
        window.clearInterval(timer);
        gsi.initialize({
          client_id: CLIENT_ID,
          callback: ({ credential }) => signIn(credential),
        });
        gsi.renderButton(buttonRef.current, {
          theme: 'filled_black',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          width: 320,
        });
        setStatus('ready');
      } else if (++tries > 50) {
        window.clearInterval(timer);
        setStatus('unavailable');
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [signIn]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black"></div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-[450px] p-10 bg-slate-900/40 border border-white/10 rounded-3xl backdrop-blur-3xl shadow-[0_0_100px_rgba(59,130,246,0.15)] text-center">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>

        <h1 className="text-5xl font-black text-white italic tracking-tighter mb-2">IN PURSUIT</h1>
        <p className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.5em] mb-12">Your AI Native Journey</p>

        <div className="flex flex-col items-center gap-4">
          <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Sign in to start your roadmap</p>
          <div ref={buttonRef} className="min-h-[44px] flex justify-center" />
          {status === 'loading' && (
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Loading Google sign-in...</p>
          )}
          {status === 'unavailable' && (
            <p className="text-red-400 text-[10px] font-bold text-center">
              {CLIENT_ID
                ? 'Google sign-in could not load. Check your connection or ad blocker and refresh.'
                : 'Sign-in is not configured (VITE_GOOGLE_CLIENT_ID is missing).'}
            </p>
          )}
          {loginError && <p className="text-red-400 text-[10px] font-bold text-center">{loginError}</p>}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-[8px] font-bold text-white/30 uppercase tracking-[0.2em]">
            Works with any Google account • We only use your name and email
          </p>
        </div>
      </motion.div>
    </div>
  );
}
