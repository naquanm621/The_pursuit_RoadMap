import { motion } from 'motion/react';
import { ArrowRight, Eye, EyeOff, Lock, User } from 'lucide-react';
import type { AppState } from '../state/useAppState';

export function LoginView({ app }: { app: AppState }) {
  const { email, setEmail, password, setPassword, showPassword, setShowPassword, loginError, handleLogin } = app;
  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/80 to-black"></div>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-[450px] p-10 bg-slate-900/40 border border-white/10 rounded-3xl backdrop-blur-3xl shadow-[0_0_100px_rgba(59,130,246,0.15)] text-center">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
        
        <h1 className="text-5xl font-black text-white italic tracking-tighter mb-2">IN PURSUIT</h1>
        <p className="text-blue-400 text-[10px] font-bold uppercase tracking-[0.5em] mb-12">Your AI Native Journey</p>

        <form onSubmit={handleLogin} className="space-y-6 text-left">
          <div>
            <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2 ml-1">Builder ID</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your credentials"
                className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-2 ml-1">Access Code</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={18} />
              <input 
                type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white focus:outline-none focus:border-blue-500 transition-all"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {loginError && <p className="text-red-400 text-[10px] font-bold text-center animate-shake">{loginError}</p>}

          <button type="submit" className="w-full bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 p-0.5 rounded-2xl group active:scale-95 transition-transform shadow-lg shadow-blue-500/20">
            <div className="bg-slate-900/10 group-hover:bg-transparent py-4 rounded-[14px] flex items-center justify-center gap-3 transition-colors">
              <span className="text-white font-black uppercase tracking-widest text-sm">Initialize Connection</span>
              <ArrowRight size={18} className="text-white" />
            </div>
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-[8px] font-bold text-white/30 uppercase tracking-[0.2em]">
            System Status: <span className="text-green-500">Online</span> • Secure Connection Established
          </p>
        </div>
      </motion.div>
    </div>
  );
}
