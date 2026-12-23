import { motion, AnimatePresence } from 'motion/react';
import { Star } from 'lucide-react';
import type { GoldenSkillNode } from '../../data/curriculum';
import type { AppState } from '../../state/useAppState';

export function PathNodes({ app }: { app: AppState }) {
  const { setCompletedWeeks, aiPaths, setAiPaths, discoveredNodes, setDiscoveredNodes, setGoldenSkillNodes, setLastCombo, setHoveredPath, showGoldStars } = app;
  return (
    <AnimatePresence>
      {/* AI Paths (undiscovered) - always visible */}
      {aiPaths.map((path) => {
        return (
          <motion.button 
            key={path.id} 
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-50" 
            style={{ left: `${Math.min(path.endpoint.x, 85)}%`, top: `${path.endpoint.y}%` }} 
            initial={{ scale: 0, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.3, rotate: 10, y: -3 }}
            whileTap={{ scale: 0.9 }}
            onMouseEnter={() => setHoveredPath(path)}
            onMouseLeave={() => setHoveredPath(null)}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();

              // Compute the stable grid endpoint ONCE (outside setState so both updaters see the same value)
              const discoveryIndex = discoveredNodes.length;
              const row = Math.floor(discoveryIndex / 3);
              const col = discoveryIndex % 3;
              const endpoint = {
                x: Math.min(85 + col * 6, 97),
                y: Math.min(12 + row * 18, 88)
              };

              // First discovery - add to discovered nodes
              setDiscoveredNodes(prev => [...prev, { ...path, endpoint }]);
              setAiPaths([]);
              setLastCombo("");

              // Create GOLDEN SKILL NODES on the map
              setGoldenSkillNodes(prev => {
                if (!path.goldenSkills || path.goldenSkills.length === 0) return prev;
                const newNodes: GoldenSkillNode[] = [];
                const skillCount = path.goldenSkills.length;
                const radius = 14;
                const startAngle = -Math.PI / 3; // start from upper-right
                const arcSpan = (2 * Math.PI) / 3; // 120 degree arc
                path.goldenSkills.forEach((skill, idx) => {
                  // Radial arc placement around parent endpoint
                  const angle = startAngle + (skillCount > 1 ? (idx / (skillCount - 1)) * arcSpan : 0);
                  let gx = endpoint.x + Math.cos(angle) * radius;
                  let gy = endpoint.y + Math.sin(angle) * radius;
                  // Global collision pass against ALL golden nodes (existing + new batch)
                  for (let iter = 0; iter < 5; iter++) {
                    let moved = false;
                    for (const n of [...prev, ...newNodes]) {
                      const dx = gx - n.position.x;
                      const dy = gy - n.position.y;
                      const d = Math.sqrt(dx * dx + dy * dy);
                      if (d < 15 && d > 0) {
                        const push = (15 - d) / d;
                        gx += dx * push * 0.6;
                        gy += dy * push * 0.6;
                        moved = true;
                      }
                    }
                    if (!moved) break;
                  }
                  // Clamp inside viewport
                  gx = Math.max(76, Math.min(98, gx));
                  gy = Math.max(6, Math.min(90, gy));
                  newNodes.push({
                    id: `golden-${path.id}-${idx}`,
                    name: skill,
                    parentPathId: path.id,
                    position: { x: gx, y: gy },
                    training: path.goldenTraining?.find(t => t.skill === skill)
                      ? {
                          course: path.goldenTraining.find(t => t.skill === skill)!.course,
                          platform: path.goldenTraining.find(t => t.skill === skill)!.platform,
                          url: path.goldenTraining.find(t => t.skill === skill)!.url
                        }
                      : undefined,
                    isCompleted: false
                  });
                });
                return [...prev, ...newNodes];
              });
            }}
          >
            <div 
              className="w-5 h-5 md:w-7 md:h-7 rounded-lg flex items-center justify-center border-2 relative"
              style={{ 
                borderColor: path.color,
                background: `linear-gradient(135deg, ${path.color}30 0%, ${path.color}10 100%)`,
                boxShadow: `0 0 10px ${path.color}50`
              }}
            >
              <Star size={14} color={path.color} fill={path.color} fillOpacity={0.3} />
            </div>
            {/* Title label - only on initial AI paths */}
            <div className="absolute top-full mt-1 text-[7px] font-bold text-amber-400 uppercase whitespace-nowrap bg-black/80 px-1.5 py-0.5 rounded border border-amber-500/30">
              {path.name.length > 15 ? path.name.substring(0, 15) + '...' : path.name}
            </div>
          </motion.button>
        );
      })}
      
      {/* Discovered Nodes (gold stars) - only visible when showGoldStars is true */}
      {showGoldStars && discoveredNodes.map((path) => {
        // Use the stored endpoint so SVG lines and rendered positions stay in sync
        const xPos = path.endpoint.x;
        const yPos = path.endpoint.y;

        return (
          <motion.button
            key={path.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-50"
            style={{ left: `${xPos}%`, top: `${yPos}%` }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.25, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setHoveredPath(path)}
            onMouseLeave={() => setHoveredPath(null)}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Generate new branches from this discovered path (unlimited branching!)
              setCompletedWeeks(prev => {
                const newWeeks = path.connectedWeekIds?.filter(id => !prev.includes(id)) || [];
                return [...prev, ...newWeeks];
              });
            }}
          >
            <div 
              className="w-5 h-5 md:w-7 md:h-7 rounded-lg flex items-center justify-center border-2 relative"
              style={{ 
                borderColor: path.color,
                background: `linear-gradient(135deg, ${path.color}40 0%, ${path.color}15 100%)`,
                boxShadow: `0 0 20px ${path.color}80, 0 0 40px ${path.color}40, inset 0 1px 2px rgba(255,255,255,0.3)`
              }}
            >
              <Star size={14} color={path.color} fill={path.color} fillOpacity={0.5} />
            </div>
            {/* On Road to Skill - shown when tapped/activated */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[7px] font-bold text-emerald-400 whitespace-nowrap bg-emerald-950/90 px-2 py-0.5 rounded border border-emerald-500/30 opacity-0 group-hover:opacity-100 transition-opacity">
              On Road to Skill
            </div>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-[7px] font-black px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[60] shadow-lg border border-blue-400/30">
              Click to branch further
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-blue-600"></div>
            </div>
          </motion.button>
        );
      })}
    </AnimatePresence>
  );
}
