import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star, Briefcase, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import type { AppState } from '../../state/useAppState';

export function CareerHorizonsPanel({ app }: { app: AppState }) {
  const { aiPaths, discoveredNodes, isGenerating, isTrajectoryPanelOpen, setIsTrajectoryPanelOpen, collapsedCards, setCollapsedCards, setShowJdModal, setJdText, setJdResult, selectedSkillId, openJobSearch } = app;
  return (
    <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl backdrop-blur-md flex-grow overflow-hidden relative">
      {/* Collapse/Expand Toggle Button */}
      <button
        onClick={() => setIsTrajectoryPanelOpen(!isTrajectoryPanelOpen)}
        className="absolute top-2 right-2 z-10 w-6 h-6 bg-amber-500/20 hover:bg-amber-500/40 border border-amber-500/30 rounded flex items-center justify-center transition-all"
        title={isTrajectoryPanelOpen ? "Collapse Panel" : "Expand Panel"}
      >
        {isTrajectoryPanelOpen ? <ChevronRight size={14} className="text-amber-400" /> : <ChevronLeft size={14} className="text-amber-400" />}
      </button>
      
      {isTrajectoryPanelOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.1 }}
          className="h-full overflow-y-auto custom-scrollbar"
        >
          <div className="flex items-center justify-between mb-3 pr-8">
            <h2 className="text-[10px] font-black text-amber-400 uppercase tracking-widest flex items-center gap-2">
              <Sparkles size={12} /> CAREER HORIZONS
              {aiPaths.length > 0 && <span className="bg-amber-500/30 px-2 py-0.5 rounded-full text-[9px]">{aiPaths.length}</span>}
              {isGenerating && <span className="animate-pulse">...</span>}
            </h2>
            <button
              onClick={() => { setShowJdModal(true); setJdResult(null); setJdText(""); }}
              className="flex items-center gap-1 bg-blue-600/30 hover:bg-blue-600/60 border border-blue-500/40 text-blue-300 text-[7px] font-black uppercase px-2 py-1 rounded transition-all"
              title="Paste a job description to see how well your skills match"
            >
              <Search size={9} /> Match JD
            </button>
          </div>
          <div className="space-y-3">
        {/* MY CAREER TRAJECTORY — discovered paths */}
        {discoveredNodes.length > 0 && (
          <div className="mb-3">
            <h3 className="text-[9px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
              <Briefcase size={10} /> My Career Trajectory
              <span className="bg-emerald-500/30 px-1.5 py-0.5 rounded-full text-[8px]">{discoveredNodes.length}</span>
            </h3>
            <div className="space-y-2">
              {discoveredNodes.map(path => (
                <motion.div
                  key={`career-${path.id}`}
                  id={`career-card-${path.id}`}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className={`bg-black/60 border p-2 rounded-lg relative transition-all duration-300 ${
                    selectedSkillId === path.id
                      ? 'border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                      : 'border-emerald-500/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-[10px] font-bold text-white uppercase tracking-tight flex items-center gap-1.5">
                      <Star size={10} className="text-emerald-400" />
                      {path.name}
                    </div>
                  </div>
                  <div className="text-[8px] text-slate-400 leading-relaxed line-clamp-2">{path.description}</div>
                  <div className="flex gap-1 mt-2">
                    <button onClick={() => openJobSearch('indeed', path.searchQuery || '')} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-[7px] font-black p-1 rounded uppercase transition-colors">Indeed</button>
                    <button onClick={() => openJobSearch('linkedin', path.searchQuery || '')} className="flex-1 bg-blue-600 hover:bg-blue-500 text-[7px] font-black p-1 rounded uppercase transition-colors">LinkedIn</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence mode="popLayout">
          {aiPaths.length === 0 ? (<div className="text-slate-500 text-[9px] italic text-center py-8">Waiting for skills to analyze...</div>) : (
            aiPaths.map(path => {
              const isCollapsed = collapsedCards.has(path.id);
              return (
              <motion.div key={path.id} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-black/60 border border-amber-500/20 p-2.5 rounded-lg relative group">
                {/* Header with Collapse Toggle */}
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[10px] font-bold text-white uppercase tracking-tight flex items-center gap-1.5">
                    <Star size={10} className="text-amber-400" />
                    {path.name}
                  </div>
                  <button
                    onClick={() => {
                      const newCollapsed = new Set(collapsedCards);
                      if (isCollapsed) {
                        newCollapsed.delete(path.id);
                      } else {
                        newCollapsed.add(path.id);
                      }
                      setCollapsedCards(newCollapsed);
                    }}
                    className="w-5 h-5 bg-amber-500/10 hover:bg-amber-500/30 border border-amber-500/30 rounded flex items-center justify-center transition-all"
                    title={isCollapsed ? "Expand" : "Collapse"}
                  >
                    {isCollapsed ? <ChevronLeft size={12} className="text-amber-400 rotate-180" /> : <ChevronLeft size={12} className="text-amber-400 -rotate-90" />}
                  </button>
                </div>
                
                {/* Collapsible Content */}
                {!isCollapsed && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                <div className="text-[8px] text-slate-400 leading-relaxed mb-3">{path.description}</div>
                <div className="flex gap-1 mb-3">
                  <button onClick={() => openJobSearch('indeed', path.searchQuery || '')} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-[7px] font-black p-1 rounded uppercase transition-colors">Indeed</button>
                  <button onClick={() => openJobSearch('linkedin', path.searchQuery || '')} className="flex-1 bg-blue-600 hover:bg-blue-500 text-[7px] font-black p-1 rounded uppercase transition-colors">LinkedIn</button>
                </div>

                {path.requiredSkills && path.requiredSkills.length > 0 && (
                  <div className="mb-2 bg-amber-500/10 p-1.5 rounded border border-amber-500/20">
                    <div className="text-[7px] font-black text-amber-400 uppercase tracking-widest mb-1">Required Skills ({path.requiredSkills.length})</div>
                    <div className="flex flex-wrap gap-1">
                      {path.requiredSkills.map((skill, i) => (
                        <span key={i} className="text-[6px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded uppercase">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {path.connectedWeekIds && path.connectedWeekIds.length > 0 && (
                  <div className="mb-2 bg-blue-500/10 p-1.5 rounded border border-blue-500/20">
                    <div className="text-[7px] font-black text-blue-400 uppercase tracking-widest mb-1">Connects to Weeks</div>
                    <div className="flex flex-wrap gap-1">
                      {path.connectedWeekIds.map((weekId, i) => (
                        <span key={i} className="text-[6px] bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded-full font-bold">W{weekId}</span>
                      ))}
                    </div>
                    <div className="text-[6px] text-blue-400/70 mt-1 italic">Click path on map to unlock these weeks</div>
                  </div>
                )}

                {/* GOLDEN PATH - Skills not in curriculum */}
                {path.goldenSkills && path.goldenSkills.length > 0 && (
                  <div className="mb-3 bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 p-2.5 rounded-lg border-2 border-amber-400/50 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center">
                        <span className="text-[10px]">★</span>
                      </div>
                      <div className="text-[9px] font-black text-amber-300 uppercase tracking-widest">Golden Path Skills</div>
                      <span className="text-[7px] text-amber-400/70 italic">(Beyond Curriculum)</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {path.goldenSkills.map((skill, i) => (
                        <span key={i} className="text-[7px] bg-gradient-to-r from-amber-500/30 to-yellow-500/30 text-amber-200 px-2 py-1 rounded-lg font-bold uppercase border border-amber-400/30 shadow-sm">{skill}</span>
                      ))}
                    </div>
                    
                    {path.goldenTraining && path.goldenTraining.length > 0 && (
                      <div className="mt-2 bg-black/40 p-2 rounded border border-amber-500/20">
                        <div className="text-[7px] font-black text-amber-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                          <span>🎓</span> Golden Training
                        </div>
                        <div className="space-y-1.5">
                          {path.goldenTraining.map((training, i) => (
                            <a key={i} href={training.url} target="_blank" rel="noopener noreferrer" className="flex flex-col group/link bg-amber-500/10 p-1.5 rounded hover:bg-amber-500/20 transition-colors">
                              <div className="flex items-center justify-between">
                                <span className="text-[7px] text-amber-200 font-bold group-hover/link:text-amber-100 transition-colors truncate max-w-[70%]">{training.course}</span>
                                <span className="text-[6px] bg-amber-500/30 text-amber-300 px-1.5 py-0.5 rounded uppercase">{training.platform}</span>
                              </div>
                              <span className="text-[6px] text-amber-400/60 italic mt-0.5">for: {training.skill}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {path.courses && path.courses.length > 0 && (
                  <div className="mb-3 bg-white/5 p-2 rounded border border-white/5">
                    <div className="text-[7px] font-black text-blue-400 uppercase tracking-widest mb-1">Recommended Training</div>
                    <div className="space-y-1">
                      {path.courses.map((course, i) => (
                        <a key={i} href={course.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group/link">
                          <span className="text-[7px] text-slate-300 group-hover/link:text-blue-300 transition-colors truncate max-w-[80%]">{course.title}</span>
                          <span className="text-[6px] text-slate-500 uppercase">{course.platform}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1 border-t border-slate-800 pt-2">
                  <span className="text-[7px] text-slate-500 uppercase mr-1">Bridge:</span>
                  {path.additionalSkills.map((s, i) => (<span key={i} className="text-[7px] text-amber-500 font-bold uppercase">{s}</span>))}
                </div>
                  </motion.div>
                )}
              </motion.div>
              );
            })
          )}
        </AnimatePresence>
          </div>
        </motion.div>
      )}
    </div>
  );
}
