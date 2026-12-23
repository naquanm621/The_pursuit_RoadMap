import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Plus, X, ArrowRight } from 'lucide-react';
import type { AppState } from '../state/useAppState';

export function OnboardingView({ app }: { app: AppState }) {
  const { setView, previousSkills, setPreviousSkills, skillInput, setSkillInput, addPreviousSkill } = app;
  return (
    <div className="fixed inset-0 bg-[#0a0a0f] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent pointer-events-none"></div>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg bg-slate-900/50 border border-blue-500/30 p-8 rounded-2xl backdrop-blur-xl shadow-2xl relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
        <div className="mb-8"><h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter italic">Welcome to Pursuit</h1><p className="text-slate-400 text-sm">Tell us what you already know. Our AI will combine your past experience with the curriculum.</p></div>
        <form onSubmit={addPreviousSkill} className="mb-6"><label className="block text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Previous Skills</label><div className="flex gap-2"><div className="relative flex-grow"><Terminal className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} /><input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} placeholder="e.g. Graphic Design, Python..." className="w-full bg-black/40 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" /></div><button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-lg transition-colors"><Plus size={20} /></button></div></form>
        <div className="flex flex-wrap gap-2 mb-8 min-h-[100px] content-start bg-black/20 p-4 rounded-xl border border-slate-800/50">{previousSkills.length === 0 && <span className="text-slate-600 text-xs italic">No skills added yet...</span>}
          <AnimatePresence>{previousSkills.map(skill => (
            <motion.div key={skill} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">{skill}
              <button onClick={() => setPreviousSkills(previousSkills.filter(s => s !== skill))} className="hover:text-white"><X size={14} /></button>
            </motion.div>
          ))}</AnimatePresence>
        </div>
        <button onClick={() => setView('tutorial')} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all">Continue <ArrowRight size={18} /></button>
      </motion.div>
    </div>
  );
}
