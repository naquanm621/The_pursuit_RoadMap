import { motion } from 'motion/react';
import { weeks } from '../../data/curriculum';
import type { AppState } from '../../state/useAppState';

export function WeekNodes({ app }: { app: AppState }) {
  const { completedWeeks, setHoveredWeek, toggleWeek } = app;
  return (
    <>
      {weeks.map(week => {
        const isCompleted = completedWeeks.includes(week.id);
        const Icon = week.icon;
        const completionOrder = completedWeeks.indexOf(week.id);
        return (
          <motion.button 
            key={week.id} 
            onClick={() => toggleWeek(week.id)} 
            onMouseEnter={() => setHoveredWeek(week.id)} 
            onMouseLeave={() => setHoveredWeek(null)} 
            className="absolute transform -translate-x-1/2 -translate-y-1/2" 
            style={{ left: `${week.position.x}%`, top: `${week.position.y}%` }} 
            whileHover={{ scale: 1.2, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <div 
              className={`w-8 h-8 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 relative ${isCompleted ? 'bg-gradient-to-br from-blue-500 to-blue-700 border-blue-300 shadow-lg shadow-blue-500/40' : 'bg-gradient-to-br from-slate-800 to-slate-900 border-slate-600'}`}
            >
              <Icon size={16} className={isCompleted ? 'text-white' : 'text-slate-500'} />
              {/* Week number badge with different colors */}
              <div className={`absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black border border-black shadow-md ${
                week.id === 1 ? 'bg-red-500 text-white' :
                week.id === 2 ? 'bg-orange-500 text-white' :
                week.id === 3 ? 'bg-yellow-500 text-black' :
                week.id === 4 ? 'bg-green-500 text-white' :
                week.id === 5 ? 'bg-cyan-500 text-white' :
                week.id === 6 ? 'bg-blue-500 text-white' :
                week.id === 7 ? 'bg-purple-500 text-white' :
                'bg-pink-500 text-white'
              }`}>
                {week.id}
              </div>
              {isCompleted && (
                <div className="absolute -top-2 -right-2 bg-blue-400 text-black text-[7px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-black">
                  {completionOrder + 1}
                </div>
              )}
            </div>
            <div className={`absolute top-full mt-2 text-[7px] md:text-[9px] font-bold whitespace-nowrap px-2 py-0.5 rounded-full border backdrop-blur-sm ${isCompleted ? 'text-blue-200 bg-blue-950/80 border-blue-500/50' : 'text-slate-400 bg-black/60 border-slate-700'} max-w-[100px] overflow-hidden text-ellipsis`}>
              {week.skill}
            </div>
          </motion.button>
        );
      })}
    </>
  );
}
