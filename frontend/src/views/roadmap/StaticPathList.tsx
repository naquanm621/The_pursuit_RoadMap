import { motion } from 'motion/react';
import { staticPaths } from '../../data/curriculum';
import type { AppState } from '../../state/useAppState';

export function StaticPathList({ app }: { app: AppState }) {
  const { isTrajectoryPanelOpen, openJobSearch, getPathProgress } = app;
  return (
    <>
      {isTrajectoryPanelOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="grid grid-cols-1 gap-2 shrink-0"
        >
          {staticPaths.map(path => {
            const progress = getPathProgress(path);
            const isUnlocked = progress === 100;
            return (
              <div key={path.id} className="bg-slate-900/50 border border-slate-800 p-2.5 rounded-lg">
                <div className="flex justify-between items-center mb-1"><span className="text-[8px] md:text-[9px] font-bold text-white uppercase">{path.name}</span><span className="text-[8px] text-slate-500">{Math.round(progress)}%</span></div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden mb-2"><motion.div className="h-full" style={{ backgroundColor: path.color }} animate={{ width: `${progress}%` }} /></div>
                {isUnlocked && (<div className="flex gap-1">
                  <button onClick={() => openJobSearch('indeed', path.searchQuery || '')} className="flex-1 bg-indigo-600/40 hover:bg-indigo-600 text-[6px] font-black p-1 rounded uppercase transition-colors">Indeed</button>
                  <button onClick={() => openJobSearch('linkedin', path.searchQuery || '')} className="flex-1 bg-blue-600/40 hover:bg-blue-600 text-[6px] font-black p-1 rounded uppercase transition-colors">LinkedIn</button>
                </div>)}
              </div>
            );
          })}
        </motion.div>
      )}
    </>
  );
}
