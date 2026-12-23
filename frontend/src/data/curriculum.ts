// Curriculum weeks, built-in career paths and readiness milestones.
import type { LucideIcon } from 'lucide-react';
import { Zap, Brain, Code, Database, Cpu, Globe, Rocket, Layers } from 'lucide-react';

export interface Week {
  id: number;
  title: string;
  skill: string;
  review: string[];
  icon: LucideIcon;
  position: { x: number; y: number };
}

export interface CareerPath {
  id: string;
  name: string;
  requiredWeeks: number[];
  additionalSkills: string[];
  color: string;
  endpoint: { x: number; y: number };
  isAI?: boolean;
  description?: string;
  searchQuery?: string;
  parentId?: string | number; // To track mesh connections
  courses?: { title: string; url: string; platform: string }[]; // For training suggestions
  requiredSkills?: string[]; // Skills needed to unlock this path
  connectedWeekIds?: number[]; // Which weeks connect to this path for unlimited branching
  goldenSkills?: string[]; // Skills NOT in curriculum - the golden path unique skills
  goldenTraining?: { skill: string; course: string; platform: string; url: string }[]; // Training for golden skills
}

// One career path as returned by POST /api/career-path (Gemini output).
export interface CareerPathResponse {
  careerTitle: string;
  description?: string;
  bridgeSuggestion?: string;
  leapSuggestion?: string;
  indeedQuery?: string;
  requiredSkills?: string[];
  goldenSkills?: string[];
  goldenTraining?: { skill: string; course: string; platform: string; url: string }[];
  topCourses?: { title: string; url: string; platform: string }[];
  connectedWeekIds?: number[];
  x?: number;
  y?: number;
}

export interface GoldenSkillNode {
  id: string;
  name: string;
  parentPathId: string;
  position: { x: number; y: number };
  training?: { course: string; platform: string; url: string };
  isCompleted?: boolean;
}

export const weeks: Week[] = [
  { 
    id: 1, title: 'Week 1', skill: 'AI Fundamentals', icon: Brain, position: { x: 8, y: 50 },
    review: ['Program Onboarding', 'How AI Learns', 'AI Prompting Techniques', 'Prompt Blueprinting', 'AI Ethics & Advocacy']
  },
  { 
    id: 2, title: 'Week 2', skill: 'Foundations & Automation', icon: Globe, position: { x: 18, y: 35 },
    review: ['AI Architecture', 'Web Building Blocks', 'IDEs & AI Assistance', 'GitHub & Version Control', 'Deployment Basics']
  },
  { 
    id: 3, title: 'Week 3', skill: 'Problem ID & Ideation', icon: Code, position: { x: 28, y: 55 },
    review: ['Root Cause Analysis', 'Ideation & Scoping', 'Value Propositions', 'Frontend vs Backend', 'Feedback Loops']
  },
  { 
    id: 4, title: 'Week 4', skill: 'Workflow Automation', icon: Zap, position: { x: 38, y: 40 },
    review: ['AI-assisted Workflows', 'Workflow Mapping', 'Package Managers', 'MVP Practices', 'Building in Public']
  },
  { 
    id: 5, title: 'Week 5', skill: 'Data Management', icon: Database, position: { x: 48, y: 60 },
    review: ['Intro to Databases', 'Storing & Using Data', 'Data Schemas', 'API Integration', 'Competitive Positioning']
  },
  { 
    id: 6, title: 'Week 6', skill: 'UX/UI Principles', icon: Layers, position: { x: 58, y: 45 },
    review: ['UX/UI Deep Dive', 'Interface Design', 'UI Kits Exploration', 'User Journeys', 'Personal Pop Pitch']
  },
  { 
    id: 7, title: 'Week 7', skill: 'Testing & Debugging', icon: Cpu, position: { x: 68, y: 35 },
    review: ['QA & Maintenance', 'AI-Informed Debugging', 'Automated Testing', 'Regression Testing', 'Hackathon Logic']
  },
  { 
    id: 8, title: 'Week 8', skill: 'Synthesis & Showcase', icon: Rocket, position: { x: 78, y: 50 },
    review: ['Codifying Learnings', 'Product Demo Best Practices', 'Presentation Practice', 'Final Build Synthesis', 'Demo Day & Celebration']
  },
];

export const staticPaths: CareerPath[] = [
  {
    id: 'product-engineer',
    name: 'Product Engineer',
    requiredWeeks: [1, 2, 3, 6, 8],
    additionalSkills: ['Figma', 'React'],
    color: '#00ffff',
    endpoint: { x: 92, y: 30 },
    searchQuery: 'Product Engineer React'
  },
  {
    id: 'automation-expert',
    name: 'Automation Expert',
    requiredWeeks: [1, 2, 4, 5, 7],
    additionalSkills: ['Python', 'Docker'],
    color: '#ff00ff',
    endpoint: { x: 92, y: 60 },
    searchQuery: 'Automation Engineer Python'
  },
  {
    id: 'fullstack-specialist',
    name: 'Full Stack AI',
    requiredWeeks: [1, 2, 3, 4, 5, 6, 7, 8],
    additionalSkills: ['System Design'],
    color: '#ffff00',
    endpoint: { x: 92, y: 90 },
    searchQuery: 'Full Stack AI Developer'
  },
];

export const predictionData = [
  { weeks: 2, readiness: '5%', status: 'Novice' },
  { weeks: 4, readiness: '20%', status: 'Apprentice' },
  { weeks: 6, readiness: '55%', status: 'Job Ready' },
  { weeks: 8, readiness: '85%', status: 'Professional' },
];

export type AppView = 'login' | 'onboarding' | 'tutorial' | 'roadmap' | 'log';
