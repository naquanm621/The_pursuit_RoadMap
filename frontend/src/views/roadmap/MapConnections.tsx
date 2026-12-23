import { motion, AnimatePresence } from 'motion/react';
import { weeks } from '../../data/curriculum';
import type { AppState } from '../../state/useAppState';

export function MapConnections({ app }: { app: AppState }) {
  const { completedWeeks, aiPaths, discoveredNodes, showGoldStars } = app;
  return (
    <svg className="absolute inset-0 size-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        {/* Glow Filter */}
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        {/* Strong Glow Filter for golden elements */}
        <filter id="strongGlow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feColorMatrix in="blur" type="matrix" values="
            1 0 0 0 0
            0 1 0 0 0
            0 0 1 0 0
            0 0 0 18 -7" result="glow"/>
          <feMerge>
            <feMergeNode in="glow"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        {/* Animated gradient for roads */}
        <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6">
            <animate attributeName="stop-color" values="#3b82f6;#818cf8;#3b82f6" dur="4s" repeatCount="indefinite"/>
          </stop>
          <stop offset="50%" stopColor="#818cf8">
            <animate attributeName="stop-color" values="#818cf8;#8b5cf6;#818cf8" dur="4s" repeatCount="indefinite"/>
          </stop>
          <stop offset="100%" stopColor="#8b5cf6">
            <animate attributeName="stop-color" values="#8b5cf6;#3b82f6;#8b5cf6" dur="4s" repeatCount="indefinite"/>
          </stop>
        </linearGradient>
        
        {/* Animated gold gradient for golden paths */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24">
            <animate attributeName="stop-color" values="#fbbf24;#f59e0b;#fbbf24" dur="3s" repeatCount="indefinite"/>
          </stop>
          <stop offset="50%" stopColor="#f59e0b">
            <animate attributeName="stop-color" values="#f59e0b;#fbbf24;#f59e0b" dur="3s" repeatCount="indefinite"/>
          </stop>
          <stop offset="100%" stopColor="#fbbf24">
            <animate attributeName="stop-color" values="#fbbf24;#f59e0b;#fbbf24" dur="3s" repeatCount="indefinite"/>
          </stop>
        </linearGradient>
        
        {/* Energy pattern for roads */}
        <pattern id="energyPattern" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="2" fill="white" opacity="0.5">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite"/>
          </circle>
        </pattern>
      </defs>
      <AnimatePresence>
        {/* GOLDEN MASTER PATH - Only shows when ALL weeks 1-8 are completed */}
        {completedWeeks.length >= 8 && weeks.map((week, idx) => {
          if (idx === 0) return null;
          const from = weeks[idx - 1];
          const to = week;
          
          // Calculate curved path for smoother connection
          const midX = (from.position.x + to.position.x) / 2;
          const midY = (from.position.y + to.position.y) / 2 - 8; // Curve upward
          const pathD = `M${from.position.x},${from.position.y} Q${midX},${midY} ${to.position.x},${to.position.y}`;
          
          return (
            <motion.path 
              key={`golden-path-${from.id}-${to.id}`} 
              d={pathD}
              stroke="url(#goldGradient)"
              strokeWidth="0.5"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }} 
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1, delay: idx * 0.1 }}
            />
          );
        })}

        {/* User's actual completion path (blue) */}
        {completedWeeks.map((weekId, idx) => {
          if (idx === 0) return null;
          const from = weeks.find(w => w.id === completedWeeks[idx - 1]);
          const to = weeks.find(w => w.id === weekId);
          if (!from || !to) return null;
          // Calculate curved path for smoother connection
          const midX = (from.position.x + to.position.x) / 2;
          const midY = (from.position.y + to.position.y) / 2 - 5; // Gentle curve
          const pathD = `M${from.position.x},${from.position.y} Q${midX},${midY} ${to.position.x},${to.position.y}`;
          
          return (
            <motion.path 
              key={`order-road-${from.id}-${to.id}`} 
              d={pathD}
              stroke="url(#roadGradient)" 
              strokeWidth="0.6" 
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }} 
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            />
          );
        })}
        {/* Lines connecting discovered nodes to each other - curved and subtle */}
        {showGoldStars && discoveredNodes.map((node, idx) => {
          if (idx === 0) return null;
          const prevNode = discoveredNodes[idx - 1];
          const fromX = prevNode.endpoint.x;
          const fromY = prevNode.endpoint.y;
          const toX = node.endpoint.x;
          const toY = node.endpoint.y;
          // Curved path
          const midX = (fromX + toX) / 2;
          const midY = Math.min(fromY, toY) - 3;
          const pathD = `M${fromX},${fromY} Q${midX},${midY} ${toX},${toY}`;

          return (
            <motion.path
              key={`discovered-link-${node.id}`}
              d={pathD}
              stroke="#fbbf2460"
              strokeWidth="0.4"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="3,3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            />
          );
        })}
        
        {/* Lines to AI Paths and Discovered Nodes */}
        {showGoldStars && [...discoveredNodes, ...aiPaths].map((path) => {
          const parent = weeks.find(w => w.id === path.parentId) || discoveredNodes.find(d => d.id === path.parentId);
          if (!parent) return null;

          // Get correct X/Y for parent (might be a week or another path)
          // Parent is a curriculum week (has position) or another path (has endpoint).
          const from = 'position' in parent ? parent.position : parent.endpoint;
          const fromX = from.x;
          const fromY = from.y;

          const isDiscovered = discoveredNodes.find(d => d.id === path.id);
          const toX = isDiscovered ? path.endpoint.x : Math.min(path.endpoint.x, 80);
          const toY = isDiscovered ? path.endpoint.y : path.endpoint.y;

          return (
            <g key={`ai-road-group-${path.id}`}>
              {/* Main connection line from parent to path - curved */}
              <motion.path
                key={`ai-road-${path.id}`}
                d={`M${fromX},${fromY} Q${(fromX + toX) / 2},${Math.min(fromY, toY) - 6} ${toX},${toY}`}
                stroke={isDiscovered ? "#fbbf24a0" : "#fbbf2460"}
                strokeWidth={isDiscovered ? "0.5" : "0.3"}
                strokeLinecap="round"
                fill="none"
                strokeDasharray={isDiscovered ? "0" : "3,2"}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: isDiscovered ? 0.7 : 0.4 }}
                transition={{ duration: 0.6 }}
              />
            </g>
          );
        })}
      </AnimatePresence>
    </svg>
  );
}
