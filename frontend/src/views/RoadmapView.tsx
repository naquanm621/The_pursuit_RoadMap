import { motion } from 'motion/react';
import type { AppState } from '../state/useAppState';
import { TopHud } from './roadmap/TopHud';
import { MapBanners } from './roadmap/MapBanners';
import { MapConnections } from './roadmap/MapConnections';
import { WeekNodes } from './roadmap/WeekNodes';
import { GoldenSkillLayer } from './roadmap/GoldenSkillLayer';
import { PathNodes } from './roadmap/PathNodes';
import { CareerHorizonsPanel } from './roadmap/CareerHorizonsPanel';
import { JdMatchModal } from './roadmap/JdMatchModal';
import { StaticPathList } from './roadmap/StaticPathList';

export function RoadmapView({ app }: { app: AppState }) {
  const { theme, discoveredNodes, mapScale, setMapScale, mapContainerRef, isTrajectoryPanelOpen } = app;
  return (
    <div className={`fixed inset-0 overflow-hidden flex flex-col p-4 md:p-6 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-slate-100'}`}>
      <div className={`absolute inset-0 pointer-events-none ${theme === 'dark' ? 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent' : 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-200/30 via-transparent to-transparent'}`}></div>

      <TopHud app={app} />

      <div className={`flex flex-grow gap-4 min-h-0 ${theme === 'dark' ? '' : 'bg-slate-100'}`}>
        <div 
          ref={mapContainerRef}
          className={`relative flex-grow border rounded-xl backdrop-blur-sm overflow-auto custom-scrollbar scroll-smooth ${theme === 'dark' ? 'border-blue-500/20 bg-black/40' : 'border-blue-300/50 bg-white/60'}`}
        >
          {/* Zoom Controls */}
          <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2">
            <button 
              onClick={() => setMapScale(prev => Math.min(prev + 0.1, 2))}
              className={`w-10 h-10 border rounded-lg flex items-center justify-center transition-colors shadow-lg ${theme === 'dark' ? 'bg-slate-900/90 border-blue-500/30 text-blue-400 hover:bg-blue-600/20' : 'bg-white/90 border-blue-400/50 text-blue-600 hover:bg-blue-100'}`}
            >
              <span className="text-lg font-bold">+</span>
            </button>
            <button 
              onClick={() => setMapScale(prev => Math.max(prev - 0.1, 0.5))}
              className={`w-10 h-10 border rounded-lg flex items-center justify-center transition-colors shadow-lg ${theme === 'dark' ? 'bg-slate-900/90 border-blue-500/30 text-blue-400 hover:bg-blue-600/20' : 'bg-white/90 border-blue-400/50 text-blue-600 hover:bg-blue-100'}`}
            >
              <span className="text-lg font-bold">-</span>
            </button>
            <button 
              onClick={() => setMapScale(1)}
              className={`w-10 h-10 border rounded-lg flex items-center justify-center transition-colors shadow-lg text-[9px] font-bold ${theme === 'dark' ? 'bg-slate-900/90 border-blue-500/30 text-blue-400 hover:bg-blue-600/20' : 'bg-white/90 border-blue-400/50 text-blue-600 hover:bg-blue-100'}`}
            >
              100%
            </button>
          </div>
          
          <div 
            className="relative h-full min-h-[600px] transition-transform duration-300 ease-out origin-top-left" 
            style={{ 
              minWidth: `${Math.max(100, (discoveredNodes.length / 2) * 40 + 100)}%`,
              transform: `scale(${mapScale})`,
              width: `${100 / mapScale}%`,
              height: `${100 / mapScale}%`
            }}
          >
            <MapBanners app={app} />

            <MapConnections app={app} />

            <WeekNodes app={app} />

            <GoldenSkillLayer app={app} />

            <PathNodes app={app} />
          </div>
        </div>

        {/* Discoveries Panel - Collapsible */}
        <motion.div 
          className={`flex flex-col gap-3 overflow-hidden shrink-0 ${isTrajectoryPanelOpen ? 'w-56 md:w-80' : 'w-10'}`}
          animate={{ width: isTrajectoryPanelOpen ? (window.innerWidth >= 768 ? 320 : 224) : 40 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <CareerHorizonsPanel app={app} />

          <JdMatchModal app={app} />

          <StaticPathList app={app} />
        </motion.div>
      </div>
    </div>
  );
}
