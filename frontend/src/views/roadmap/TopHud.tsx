import { Star, MessageSquare, ChevronLeft, Moon, Sun } from 'lucide-react';
import type { AppState } from '../../state/useAppState';

export function TopHud({ app }: { app: AppState }) {
  const { setView, theme, setTheme, completedWeeks, showGoldStars, setShowGoldStars, currentPrediction } = app;
  return (
    <>
      {/* Top HUD */}
      <div className={`flex flex-row justify-between items-center mb-4 shrink-0 p-2 rounded-xl ${theme === 'dark' ? '' : 'bg-white/80 shadow-lg border border-slate-200'}`}>
        <div>
          <h1 className={`text-xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r leading-tight ${theme === 'dark' ? 'from-blue-400 via-indigo-400 to-purple-400' : 'from-blue-600 via-indigo-600 to-purple-600'}`}>
            PURSUIT ROADMAP
          </h1>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] uppercase font-bold tracking-widest ${theme === 'dark' ? 'text-blue-300/50' : 'text-slate-500'}`}>
              {completedWeeks.length}/8 WEEKS COMPLETED
            </span>
            <button onClick={() => setView('tutorial')} className={`flex items-center gap-1 ml-3 px-3 py-1 rounded-full border transition-all uppercase tracking-widest text-[9px] font-black ${theme === 'dark' ? 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 border-slate-600/30' : 'bg-slate-200 hover:bg-slate-300 text-slate-700 border-slate-300'}`}>
              <ChevronLeft size={12} /> Guide
            </button>
            <button onClick={() => setView('log')} className={`flex items-center gap-1.5 ml-2 px-3 py-1 rounded-full border transition-all uppercase tracking-widest italic text-[9px] font-black ${theme === 'dark' ? 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border-blue-500/20' : 'bg-blue-100 hover:bg-blue-200 text-blue-700 border-blue-300'}`}>
              <MessageSquare size={12} /> Log <span className="bg-amber-500/30 px-1 rounded text-[6px] text-amber-300">FUTURE</span>
            </button>
          </div>
        </div>
        
        {/* Color Key */}
        <div className={`hidden md:flex items-center gap-3 px-3 py-2 rounded-lg border ${theme === 'dark' ? 'bg-black/30 border-white/10' : 'bg-white/80 border-slate-200 shadow-sm'}`}>
          <span className={`text-[8px] font-black uppercase tracking-widest ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Key</span>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 border border-blue-300/60 shadow-[0_0_6px_rgba(59,130,246,0.6)]"></div>
            <span className={`text-[9px] font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-blue-300' : 'text-blue-600'}`}>Core</span>
          </div>
          <div className={`h-4 w-px ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-300'}`}></div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-white border border-white/60 shadow-[0_0_6px_rgba(255,255,255,0.5)]"></div>
            <span className={`text-[9px] font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>Trajectory</span>
          </div>
          <div className={`h-4 w-px ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-300'}`}></div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-amber-400 border border-amber-300/60 shadow-[0_0_6px_rgba(251,191,36,0.6)]"></div>
            <span className={`text-[9px] font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-amber-300' : 'text-amber-600'}`}>Path</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`p-2 rounded-lg border transition-all ${theme === 'dark' ? 'bg-slate-800/50 border-slate-700 text-yellow-400 hover:bg-slate-700' : 'bg-white/80 border-slate-300 text-slate-600 hover:bg-slate-100 shadow-lg'}`}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          
          {/* Gold Stars Toggle */}
          <button
            onClick={() => setShowGoldStars(!showGoldStars)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border transition-all ${showGoldStars ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' : theme === 'dark' ? 'bg-slate-800/50 border-slate-700 text-slate-500' : 'bg-white/80 border-slate-300 text-slate-500 shadow-lg'}`}
            title={showGoldStars ? "Hide Gold Stars" : "Show Gold Stars"}
          >
            <Star size={14} className={showGoldStars ? "fill-amber-400" : ""} />
            <span className="text-[9px] font-black uppercase tracking-wider hidden md:inline">{showGoldStars ? 'Hide' : 'Show'}</span>
          </button>
          
          <div className={`border p-2 md:p-3 rounded-lg backdrop-blur-md flex items-center gap-3 ${theme === 'dark' ? 'bg-indigo-900/20 border-indigo-500/30' : 'bg-indigo-100/50 border-indigo-300/50 shadow-lg'}`}>
            <div className="text-right">
              <div className={`text-[8px] font-bold uppercase tracking-widest ${theme === 'dark' ? 'text-indigo-400' : 'text-indigo-600'}`}>Role Readiness</div>
              <div className={`text-xl md:text-2xl font-black leading-none ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{currentPrediction.readiness}</div>
            </div>
            <div className={`h-8 w-px ${theme === 'dark' ? 'bg-indigo-500/30' : 'bg-indigo-300/50'}`}></div>
            <div className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter ${theme === 'dark' ? 'text-indigo-300 bg-indigo-500/20' : 'text-indigo-700 bg-indigo-200/50'}`}>
              {currentPrediction.status}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
