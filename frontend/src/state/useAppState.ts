// All app state, effects and handlers. Views receive the returned object.
import { useState, useMemo, useEffect, useRef } from 'react';
import { weeks, predictionData } from '../data/curriculum';
import type { CareerPath, GoldenSkillNode, AppView, CareerPathResponse } from '../data/curriculum';
import { apiPost } from '../lib/api';
import {
  onSessionExpired,
  readUserFromToken,
  setSession,
  type SignedInUser,
} from '../lib/session';

export function useAppState() {
  const [view, setView] = useState<AppView>('login');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [completedWeeks, setCompletedWeeks] = useState<number[]>([]);
  const [aiPaths, setAiPaths] = useState<CareerPath[]>([]);
  const [discoveredNodes, setDiscoveredNodes] = useState<CareerPath[]>([]);
  const [goldenSkillNodes, setGoldenSkillNodes] = useState<GoldenSkillNode[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [mapScale, setMapScale] = useState(1);
  const [lastCombo, setLastCombo] = useState("");
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef({ scrollLeft: 0, scrollTop: 0 });
  
  // Keyboard zoom controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === '=' || e.key === '+') {
          e.preventDefault();
          setMapScale(prev => Math.min(prev + 0.1, 2));
        } else if (e.key === '-') {
          e.preventDefault();
          setMapScale(prev => Math.max(prev - 0.1, 0.5));
        } else if (e.key === '0') {
          e.preventDefault();
          setMapScale(1);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null);
  const [hoveredPath, setHoveredPath] = useState<CareerPath | null>(null);
  const [isTrajectoryPanelOpen, setIsTrajectoryPanelOpen] = useState(true);
  const [showGoldStars, setShowGoldStars] = useState(true);
  const [collapsedCards, setCollapsedCards] = useState<Set<string>>(new Set());
  
  // Trajectory Engine State
  const [trajectoryName, setTrajectoryName] = useState("Aspiring AI Explorer");
  
  // Login State
  const [user, setUser] = useState<SignedInUser | null>(null);
  const [loginError, setLoginError] = useState("");
  // Where to return after re-signing in when a session expires mid-use.
  const resumeViewRef = useRef<AppView | null>(null);
  // Shown in the Journey Log header: the Google email, or the guest's name.
  const email = user?.email || user?.name || "";

  // Onboarding State
  const [previousSkills, setPreviousSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  // Chat/Journey Log State
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'model', parts: string }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // JD Match State
  const [showJdModal, setShowJdModal] = useState(false);
  const [jdText, setJdText] = useState("");
  const [jdResult, setJdResult] = useState<{
    matchScore: number;
    matchedSkills: string[];
    missingSkills: string[];
    suggestedPath: string;
    recommendation: string;
  } | null>(null);
  const [isJdLoading, setIsJdLoading] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const handleMatchJd = async () => {
    if (!jdText.trim()) return;
    setIsJdLoading(true);
    setJdResult(null);
    try {
      const allSkills = [
        ...completedWeeks.map(id => weeks.find(w => w.id === id)?.skill).filter(Boolean),
        ...previousSkills
      ] as string[];
      const data = await apiPost<NonNullable<typeof jdResult>>('/api/match-jd', { jobDescription: jdText, skills: allSkills });
      setJdResult(data);
    } catch {
      setJdResult({ matchScore: 0, matchedSkills: [], missingSkills: [], suggestedPath: '', recommendation: 'Failed to analyze. Please try again.' });
    } finally {
      setIsJdLoading(false);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Called by the Google button with a signed ID token. The server verifies
  // it on every API call; here we only read the name/email to display.
  const signIn = (credential: string) => {
    setSession(credential);
    setUser(readUserFromToken(credential));
    setLoginError("");
    setView(resumeViewRef.current ?? 'onboarding');
    resumeViewRef.current = null;
  };

  // Guest mode (sign-in off on the server): just a display name, no account.
  const signInAsGuest = (name: string) => {
    setUser({ email: '', name: name.trim() || 'Guest' });
    setLoginError("");
    setView(resumeViewRef.current ?? 'onboarding');
    resumeViewRef.current = null;
  };

  const signOut = () => {
    setSession(null);
    window.google?.accounts.id.disableAutoSelect();
    // Reload so nothing from this user's session stays in memory.
    window.location.reload();
  };

  // A 401 from the API means the ~1 hour Google token expired: ask the user
  // to sign in again, then put them back where they were.
  useEffect(() => {
    onSessionExpired(() => {
      setView(current => {
        if (current !== 'login') resumeViewRef.current = current;
        return 'login';
      });
      setLoginError("Your session expired. Please sign in again.");
    });
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMessage = chatInput.trim();
    setChatInput("");
    setChatMessages(prev => [...prev, { role: 'user', parts: userMessage }]);
    setIsChatLoading(true);

    // Future Feature - Default response without API call
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        role: 'model', 
        parts: "🚧 Journey Log AI Tutor is a future feature! For now, continue exploring your roadmap and discovering career trajectories. Every skill you complete brings new opportunities into view." 
      }]);
      setIsChatLoading(false);
    }, 800);
  };

  const toggleWeek = (weekId: number) => {
    setCompletedWeeks(prev =>
      prev.includes(weekId)
        ? prev.filter(id => id !== weekId)
        : [...prev, weekId]
    );
  };

  const addPreviousSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (skillInput.trim() && !previousSkills.includes(skillInput.trim())) {
      setPreviousSkills([...previousSkills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  useEffect(() => {
    const fetchTrajectory = async () => {
      const curriculumSkills = weeks.filter(w => completedWeeks.includes(w.id)).map(w => w.skill);
      const allSkills = [...previousSkills, ...curriculumSkills];
      
      try {
        const data = await apiPost<{ weight: number; trajectoryName: string }>('/api/trajectory', { skills: allSkills });
        setTrajectoryName(data.trajectoryName);
      } catch (error) {
        console.error('Trajectory fetch failed', error);
      }
    };
    if (view === 'roadmap' || view === 'log') {
      fetchTrajectory();
    }
  }, [completedWeeks, previousSkills, view]);

  useEffect(() => {
    const comboKey = [...completedWeeks].sort().join(',');
    if (view === 'roadmap' && (completedWeeks.length >= 2 || previousSkills.length > 0) && comboKey !== lastCombo && !isGenerating) {
      
      const timer = setTimeout(() => {
        setLastCombo(comboKey);
        
        // Preserve scroll position before generating
        if (mapContainerRef.current) {
          scrollPositionRef.current = {
            scrollLeft: mapContainerRef.current.scrollLeft,
            scrollTop: mapContainerRef.current.scrollTop
          };
        }
        
        const generateNewBranches = async () => {
          setIsGenerating(true);
          try {
            const curriculumSkills = weeks.filter(w => completedWeeks.includes(w.id)).map(w => w.skill);
            const discoveredSkills = discoveredNodes.flatMap(d => d.additionalSkills || []);
            const allSkills = [...previousSkills, ...curriculumSkills, ...discoveredSkills];
            const gaps = weeks.filter(w => w.id <= Math.max(...completedWeeks, 0) && !completedWeeks.includes(w.id)).map(w => w.skill);

            // Fix recursive nesting: Only use the last node name if it's not already in the trajectory name
            const lastNode = discoveredNodes[discoveredNodes.length - 1];
            let trajectoryContext = trajectoryName;
            if (lastNode && !trajectoryName.includes(lastNode.name)) {
              trajectoryContext = `${lastNode.name} Specialist`;
            }

            const data = await apiPost<CareerPathResponse[]>('/api/career-path', {
              skills: allSkills,
              gaps,
              trajectoryName: trajectoryContext,
              existingTitles: discoveredNodes.map(d => d.name)
            });
            
            if (Array.isArray(data)) {
              const lastNode = discoveredNodes[discoveredNodes.length - 1];
              const lastWeekId = completedWeeks[completedWeeks.length - 1];
              
              // Prevent overlapping AI path endpoints by spreading them in a grid
              const minSpacing = 14;
              const placedEndpoints: { x: number; y: number }[] = [];
              const newPaths = data.map((item, idx): CareerPath => {
                let baseX = Math.min(item.x || 88, 92);
                let baseY = Math.max(12, Math.min(88, item.y || (12 + idx * 14)));
                // Shift away from already-placed endpoints to avoid overlap
                for (const ep of placedEndpoints) {
                  const dx = baseX - ep.x;
                  const dy = baseY - ep.y;
                  const dist = Math.sqrt(dx * dx + dy * dy);
                  if (dist < minSpacing && dist > 0) {
                    baseY += (minSpacing - dist) * (dy / dist || 1);
                    baseX += (minSpacing - dist) * (dx / dist || 0) * 0.5;
                  }
                }
                baseX = Math.max(82, Math.min(96, baseX));
                baseY = Math.max(8, Math.min(92, baseY));
                placedEndpoints.push({ x: baseX, y: baseY });
                return {
                  id: `ai-${Date.now()}-${idx}`,
                  name: item.careerTitle,
                  requiredWeeks: [...completedWeeks],
                  additionalSkills: [item.bridgeSuggestion ?? '', item.leapSuggestion ?? ''],
                  color: '#fbbf24',
                  endpoint: { x: baseX, y: baseY },
                  isAI: true,
                  description: item.description,
                  searchQuery: item.indeedQuery || item.careerTitle,
                  parentId: lastNode ? lastNode.id : lastWeekId,
                  courses: item.topCourses || [],
                  requiredSkills: item.requiredSkills || [],
                  connectedWeekIds: item.connectedWeekIds || completedWeeks,
                  goldenSkills: item.goldenSkills || [],
                  goldenTraining: item.goldenTraining || []
                };
              });
              setAiPaths(newPaths);
            }
          } catch (error) {
            console.error('Dynamic Branching Failed', error);
          } finally {
            setIsGenerating(false);
            // Restore scroll position after generation
            setTimeout(() => {
              if (mapContainerRef.current) {
                mapContainerRef.current.scrollLeft = scrollPositionRef.current.scrollLeft;
                mapContainerRef.current.scrollTop = scrollPositionRef.current.scrollTop;
              }
            }, 50);
          }
        };
        generateNewBranches();
      }, 1000); // 1-second debounce

      return () => clearTimeout(timer);
    }
    // Intentionally runs only when the inputs change. Adding isGenerating /
    // discoveredNodes would re-run it after every generation (a request loop).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedWeeks, lastCombo, view, previousSkills]);

  const openJobSearch = (platform: string, query: string) => {
    let url = '';
    const q = encodeURIComponent(query);
    switch(platform) {
      case 'indeed': url = `https://www.indeed.com/jobs?q=${q}`; break;
      case 'linkedin': url = `https://www.linkedin.com/jobs/search/?keywords=${q}`; break;
    }
    window.open(url, '_blank');
  };

  const getPathProgress = (path: CareerPath) => {
    const completed = path.requiredWeeks.filter(week => completedWeeks.includes(week)).length;
    return (completed / path.requiredWeeks.length) * 100;
  };

  const currentPrediction = useMemo(() => {
    const count = completedWeeks.length;
    return [...predictionData].reverse().find(p => count >= p.weeks) || { readiness: '0%', status: 'Learning' };
  }, [completedWeeks]);

  return {
    view,
    setView,
    theme,
    setTheme,
    completedWeeks,
    setCompletedWeeks,
    aiPaths,
    setAiPaths,
    discoveredNodes,
    setDiscoveredNodes,
    goldenSkillNodes,
    setGoldenSkillNodes,
    isGenerating,
    setIsGenerating,
    mapScale,
    setMapScale,
    lastCombo,
    setLastCombo,
    mapContainerRef,
    scrollPositionRef,
    hoveredWeek,
    setHoveredWeek,
    hoveredPath,
    setHoveredPath,
    isTrajectoryPanelOpen,
    setIsTrajectoryPanelOpen,
    showGoldStars,
    setShowGoldStars,
    collapsedCards,
    setCollapsedCards,
    trajectoryName,
    setTrajectoryName,
    email,
    user,
    signIn,
    signInAsGuest,
    signOut,
    loginError,
    setLoginError,
    previousSkills,
    setPreviousSkills,
    skillInput,
    setSkillInput,
    chatMessages,
    setChatMessages,
    chatInput,
    setChatInput,
    isChatLoading,
    setIsChatLoading,
    chatEndRef,
    showJdModal,
    setShowJdModal,
    jdText,
    setJdText,
    jdResult,
    setJdResult,
    isJdLoading,
    setIsJdLoading,
    selectedSkillId,
    setSelectedSkillId,
    handleMatchJd,
    handleSendMessage,
    toggleWeek,
    addPreviousSkill,
    openJobSearch,
    getPathProgress,
    currentPrediction,
  };
}

export type AppState = ReturnType<typeof useAppState>;
