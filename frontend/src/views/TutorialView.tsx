import { motion } from 'motion/react';
import { Star, ArrowRight, ChevronLeft, Moon, Sun } from 'lucide-react';
import type { AppState } from '../state/useAppState';

export function TutorialView({ app }: { app: AppState }) {
  const { setView, theme, setTheme } = app;
  return (
    <div className={`fixed inset-0 flex items-center justify-center p-3 overflow-auto ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-slate-100'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none"></div>
      
      {/* Theme Toggle */}
      <button 
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className={`absolute top-4 right-4 p-2 rounded-lg transition-all z-50 ${theme === 'dark' ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-white text-slate-600 hover:bg-slate-200 shadow-lg'}`}
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      
      {/* Back Button */}
      <button 
        onClick={() => setView('onboarding')}
        className={`absolute top-4 left-4 flex items-center gap-1 px-3 py-2 rounded-lg transition-all z-50 text-xs font-bold uppercase ${theme === 'dark' ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-white text-slate-700 hover:bg-slate-200 shadow-lg'}`}
      >
        <ChevronLeft size={16} /> Back
      </button>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`w-full max-w-xl border p-4 rounded-xl backdrop-blur-xl shadow-2xl relative my-auto ${theme === 'dark' ? 'bg-slate-900/50 border-blue-500/30' : 'bg-white/80 border-blue-300/50'}`}>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
        
        <div className="mb-3 text-center">
          <h1 className={`text-2xl font-black mb-1 uppercase tracking-tighter italic ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>Your Journey Map</h1>
          <p className={`text-xs ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Understanding your path to a tech career</p>
        </div>

        {/* Map Guide */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className={`p-2.5 rounded-lg border ${theme === 'dark' ? 'bg-black/40 border-white/5' : 'bg-slate-100 border-slate-300'}`}>
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 border border-blue-300"></div>
              <span className={`text-[10px] font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Core Curriculum</span>
            </div>
            <p className={`text-[8px] leading-tight ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>8 weeks of foundational AI & software engineering skills.</p>
          </div>
          
          <div className={`p-2.5 rounded-lg border ${theme === 'dark' ? 'bg-black/40 border-white/5' : 'bg-slate-100 border-slate-300'}`}>
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-3 h-3 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 border border-amber-300"></div>
              <span className={`text-[10px] font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Career Horizons</span>
            </div>
            <p className={`text-[8px] leading-tight ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Discover career paths based on completed weeks.</p>
          </div>
          
          <div className={`p-2.5 rounded-lg border ${theme === 'dark' ? 'bg-black/40 border-white/5' : 'bg-slate-100 border-slate-300'}`}>
            <div className="flex items-center gap-1.5 mb-1">
              <Star size={10} className="text-yellow-400" />
              <span className={`text-[10px] font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Golden Skills</span>
            </div>
            <p className={`text-[8px] leading-tight ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Premium skills unlocked through AI discoveries.</p>
          </div>
          
          <div className={`p-2.5 rounded-lg border ${theme === 'dark' ? 'bg-black/40 border-white/5' : 'bg-slate-100 border-slate-300'}`}>
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-green-500 to-emerald-700 border border-green-300"></div>
              <span className={`text-[10px] font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Week Badges</span>
            </div>
            <p className={`text-[8px] leading-tight ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Each week has a unique color. Click to complete.</p>
          </div>
        </div>

        {/* Color Key */}
        <div className={`p-2.5 rounded-lg border mb-3 ${theme === 'dark' ? 'bg-black/30 border-white/5' : 'bg-slate-200/50 border-slate-300'}`}>
          <p className={`text-[9px] font-black uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Week Colors</p>
          <div className="flex flex-wrap gap-1">
            <span className="text-[7px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold">1 AI</span>
            <span className="text-[7px] bg-orange-500 text-white px-1.5 py-0.5 rounded font-bold">2 Found</span>
            <span className="text-[7px] bg-yellow-500 text-black px-1.5 py-0.5 rounded font-bold">3 Prob</span>
            <span className="text-[7px] bg-green-500 text-white px-1.5 py-0.5 rounded font-bold">4 Auto</span>
            <span className="text-[7px] bg-cyan-500 text-white px-1.5 py-0.5 rounded font-bold">5 Data</span>
            <span className="text-[7px] bg-blue-500 text-white px-1.5 py-0.5 rounded font-bold">6 UX</span>
            <span className="text-[7px] bg-purple-500 text-white px-1.5 py-0.5 rounded font-bold">7 Test</span>
            <span className="text-[7px] bg-pink-500 text-white px-1.5 py-0.5 rounded font-bold">8 Show</span>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className={`p-3 rounded-lg border mb-3 ${theme === 'dark' ? 'bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-amber-500/10 border-amber-500/20' : 'bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-100 border-amber-300'}`}>
          <p className={`text-xs italic text-center leading-relaxed ${theme === 'dark' ? 'text-amber-200' : 'text-amber-800'}`}>
            "Every skill you master brings you closer to your future. Stay curious, stay persistent. Your Pursuit starts now."
          </p>
          <p className={`text-[9px] text-center mt-1 uppercase tracking-widest ${theme === 'dark' ? 'text-amber-400/60' : 'text-amber-600'}`}>— In Pursuit</p>
        </div>

        <button onClick={() => setView('roadmap')} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-3 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all text-sm">
          Generate My Roadmap <ArrowRight size={16} />
        </button>
      </motion.div>
    </div>
  );
}
