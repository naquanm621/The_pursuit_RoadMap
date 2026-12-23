import { motion, AnimatePresence } from 'motion/react';
import type { AppState } from '../../state/useAppState';

export function GoldenSkillLayer({ app }: { app: AppState }) {
  const { discoveredNodes, goldenSkillNodes, setSelectedSkillId } = app;
  return (
    <>
      {/* GOLDEN SKILL NODES - Visual bubbles for golden path skills */}
      <svg className="absolute inset-0 size-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
        <AnimatePresence>
          {/* Golden paths connecting skill nodes to their parent path */}
          {goldenSkillNodes.map((node, idx) => {
            const parentPath = discoveredNodes.find(p => p.id === node.parentPathId);
            if (!parentPath) return null;
            
            // Curved path from parent to skill node
            const midX = (parentPath.endpoint.x + node.position.x) / 2;
            const midY = (parentPath.endpoint.y + node.position.y) / 2 - 3;
            const pathD = `M${parentPath.endpoint.x},${parentPath.endpoint.y} Q${midX},${midY} ${node.position.x},${node.position.y}`;
            
            return (
              <motion.path
                key={`golden-line-${node.id}`}
                d={pathD}
                stroke={node.isCompleted ? "#fbbf24c0" : "#fbbf2450"}
                strokeWidth={node.isCompleted ? "0.5" : "0.3"}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={node.isCompleted ? "0" : "2,2"}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: node.isCompleted ? 0.8 : 0.4 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              />
            );
          })}
          
        </AnimatePresence>
      </svg>

      {/* Golden Skill Node Bubbles */}
      <AnimatePresence>
        {goldenSkillNodes.map((node, idx) => (
          <motion.button
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-40"
            style={{ left: `${node.position.x}%`, top: `${node.position.y}%` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setSelectedSkillId(node.parentPathId);
            }}
          >
            <div
              className={`w-7 h-7 md:w-9 md:h-9 rounded-full border-2 flex items-center justify-center transition-all duration-300 relative ${node.isCompleted ? 'shadow-lg shadow-amber-500/50' : ''}`}
              style={{
                borderColor: node.isCompleted ? '#fbbf24' : 'rgba(245,158,11,0.5)',
                background: node.isCompleted
                  ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                  : 'linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(30,41,59,0.9) 100%)',
                boxShadow: node.isCompleted
                  ? '0 0 20px rgba(251,191,36,0.7), 0 0 40px rgba(251,191,36,0.4), inset 0 1px 2px rgba(255,255,255,0.3)'
                  : '0 0 12px rgba(245,158,11,0.4), inset 0 1px 2px rgba(255,255,255,0.1)'
              }}
            >
              <span className="text-[10px] md:text-[12px] drop-shadow-[0_0_4px_rgba(251,191,36,0.8)]">★</span>
              {node.isCompleted && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-amber-300"
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                />
              )}
            </div>
            {/* Label appears on hover only */}
            <div className={`absolute top-full mt-2 text-[7px] md:text-[8px] font-bold whitespace-nowrap px-2.5 py-1 rounded-full border opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-md pointer-events-none z-50 max-w-[90px] overflow-hidden text-ellipsis shadow-lg ${node.isCompleted ? 'text-amber-200 bg-amber-950/90 border-amber-500/60' : 'text-slate-300 bg-slate-900/90 border-slate-600'}`}>
              {node.name}
            </div>
            {/* Training tooltip on hover */}
            {node.training && (
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-[6px] md:text-[7px] font-bold whitespace-nowrap px-2 py-1 rounded-md border opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-md pointer-events-none z-50 shadow-lg bg-blue-950/90 border-blue-500/40 text-blue-200">
                {node.training.platform}: {node.training.course}
              </div>
            )}
          </motion.button>
        ))}
      </AnimatePresence>
    </>
  );
}
