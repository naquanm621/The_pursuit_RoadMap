import { motion } from 'motion/react';
import { ArrowRight, Send, MessageSquare, History, LogOut } from 'lucide-react';
import { weeks } from '../data/curriculum';
import type { AppState } from '../state/useAppState';

export function JourneyLogView({ app }: { app: AppState }) {
  const { setView, signOut, completedWeeks, aiPaths, email, previousSkills, chatMessages, chatInput, setChatInput, isChatLoading, chatEndRef, handleSendMessage } = app;
  return (
    <div className="fixed inset-0 bg-[#0a0a0f] flex flex-col">
      <div className="flex justify-between items-center p-6 border-b border-white/5 bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button onClick={() => setView('roadmap')} className="text-slate-500 hover:text-white transition-colors"><ArrowRight className="rotate-180" size={24} /></button>
          <div><h1 className="text-xl font-black text-white uppercase italic tracking-tighter">Journey Log</h1><p className="text-[8px] text-blue-400 font-bold uppercase tracking-widest flex items-center gap-1">AI Tutor & Logger Active <span className="bg-amber-500/30 px-1.5 py-0.5 rounded text-[6px] text-amber-300">FUTURE FEATURE</span></p></div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block"><p className="text-[9px] text-slate-500 font-bold uppercase">{email}</p></div>
          <button onClick={signOut} title="Sign out" className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-2 rounded-lg transition-all border border-red-500/20"><LogOut size={20} /></button>
        </div>
      </div>

      <div className="flex-grow flex flex-col md:flex-row min-h-0 overflow-hidden">
        <div className="flex-grow flex flex-col bg-black/20 relative">
          <div className="flex-grow overflow-y-auto p-6 space-y-6">
            {chatMessages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                <MessageSquare size={48} className="text-blue-500 mb-4" />
                <h2 className="text-lg font-bold text-white uppercase italic mb-2">Initialize Your Log</h2>
                <p className="text-xs text-slate-400 max-w-xs">Tell me about your progress today, ask a technical question, or log a new achievement.</p>
              </div>
            )}
            {chatMessages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none border border-white/5'}`}>
                  <p className="text-sm leading-relaxed">{msg.parts}</p>
                </div>
              </motion.div>
            ))}
            {isChatLoading && <div className="flex justify-start"><div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none animate-pulse text-blue-400 text-xs font-bold uppercase tracking-widest italic">AI Processing...</div></div>}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-6 bg-slate-900/40 border-t border-white/5 backdrop-blur-xl">
            <div className="flex gap-4 relative">
              <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type a message to your AI Tutor..." className="flex-grow bg-black/40 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20" />
              <button type="submit" disabled={isChatLoading || !chatInput.trim()} className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 text-white p-4 rounded-2xl transition-all shadow-lg shadow-blue-500/20"><Send size={24} /></button>
            </div>
          </form>
        </div>

        <div className="w-full md:w-80 bg-slate-900/40 border-l border-white/5 p-6 overflow-y-auto backdrop-blur-3xl">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2"><History size={14} /> Knowledge Graph</h2>
          <div className="space-y-4">
            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-2">Learned Skills</p>
              <div className="flex flex-wrap gap-1.5">{weeks.filter(w => completedWeeks.includes(w.id)).map(w => <span key={w.id} className="bg-blue-500/10 text-blue-400 text-[8px] font-bold px-2 py-0.5 rounded uppercase">{w.skill}</span>)}
                {previousSkills.map(s => <span key={s} className="bg-indigo-500/10 text-indigo-400 text-[8px] font-bold px-2 py-0.5 rounded uppercase">{s}</span>)}
              </div>
            </div>
            <div className="bg-black/40 p-4 rounded-xl border border-white/5">
              <p className="text-[9px] font-black text-amber-400 uppercase tracking-widest mb-2">AI Discoveries</p>
              <div className="space-y-2">{aiPaths.map(p => <div key={p.id} className="text-[9px] font-bold text-slate-300 border-l-2 border-amber-500 pl-2">{p.name}</div>)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
