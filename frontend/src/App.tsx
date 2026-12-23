import { useAppState } from './state/useAppState';
import { LoginView } from './views/LoginView';
import { OnboardingView } from './views/OnboardingView';
import { TutorialView } from './views/TutorialView';
import { JourneyLogView } from './views/JourneyLogView';
import { RoadmapView } from './views/RoadmapView';

// Owns the state (useAppState) and picks which screen to show.
export default function App() {
  const app = useAppState();
  switch (app.view) {
    case 'login': return <LoginView app={app} />;
    case 'onboarding': return <OnboardingView app={app} />;
    case 'tutorial': return <TutorialView app={app} />;
    case 'log': return <JourneyLogView app={app} />;
    default: return <RoadmapView app={app} />;
  }
}
