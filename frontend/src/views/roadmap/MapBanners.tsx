import { Star, GraduationCap } from 'lucide-react';
import { weeks } from '../../data/curriculum';
import type { AppState } from '../../state/useAppState';

export function MapBanners({ app }: { app: AppState }) {
  const { theme, hoveredWeek, hoveredPath } = app;
  return (
    <>
      {/* Skill Review Banner - Simple, no lag - positioned to the right */}
      {hoveredWeek !== null && (
        <div 
          className="absolute z-[100] pointer-events-none transition-opacity duration-200"
          style={{ 
            left: `${(weeks.find(w => w.id === hoveredWeek)?.position.x || 0) + 8}%`,
            top: `${weeks.find(w => w.id === hoveredWeek)?.position.y}%`,
            transform: 'translate(0%, -50%)'
          }}
        >
          <div className="w-[180px]">
            <div className={`border p-2.5 rounded-lg shadow-lg backdrop-blur-md ${theme === 'dark' ? 'bg-slate-900/95 border-blue-500/30' : 'bg-white/95 border-blue-400/50'}`}>
              <div className="flex items-center gap-2 mb-1.5">
                <GraduationCap className={`${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} size={14} />
                <div>
                  <h3 className={`text-[11px] font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{weeks.find(w => w.id === hoveredWeek)?.title}</h3>
                  <p className={`text-[8px] uppercase ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>Skill Review</p>
                </div>
              </div>
              <div className="space-y-0.5">
                {weeks.find(w => w.id === hoveredWeek)?.review.slice(0, 3).map((item, i) => (
                  <div key={i} className={`flex items-start gap-1.5 text-[9px] ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                    <div className={`w-1 h-1 rounded-full mt-1 flex-shrink-0 ${theme === 'dark' ? 'bg-blue-500' : 'bg-blue-400'}`} />
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
        
      {/* Path Banner - Simple, follows element position */}
      {hoveredPath !== null && (
        <div 
          className="absolute z-[100] pointer-events-none transition-opacity duration-200"
          style={{ 
            left: `${Math.min(hoveredPath.endpoint.x, 85)}%`,
            top: `${hoveredPath.endpoint.y + 8}%`,
            transform: 'translate(-50%, 0%)'
          }}
        >
          <div className="w-[240px]">
            <div className="bg-slate-900/95 border border-amber-500/40 p-3 rounded-lg shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Star className="text-amber-400" size={14} />
                <div>
                  <h3 className="text-[11px] font-bold text-white">{hoveredPath.name}</h3>
                  <p className="text-[8px] text-amber-400 uppercase">Trajectory</p>
                </div>
              </div>
              <div className="text-[9px] text-slate-300 mb-2 leading-relaxed line-clamp-2">{hoveredPath.description}</div>
              
              {hoveredPath.goldenSkills && hoveredPath.goldenSkills.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {hoveredPath.goldenSkills.slice(0, 3).map((skill, i) => (
                    <span key={i} className="text-[7px] bg-yellow-500/20 text-yellow-300 px-1.5 py-0.5 rounded">★ {skill}</span>
                  ))}
                </div>
              )}
              
              <div className="mt-2 text-[8px] text-slate-500 italic">
                Click to discover
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
