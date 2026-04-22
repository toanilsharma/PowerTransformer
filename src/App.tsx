import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Activity, BookOpen, ClipboardCheck, Gauge, GraduationCap, Home, LifeBuoy } from 'lucide-react';
import { Layout } from './components/SharedUI';
import { NavItem } from './types';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const DesignLab = lazy(() => import('./pages/DesignLab').then((module) => ({ default: module.DesignLab })));
const OilLab = lazy(() => import('./pages/OilLab').then((module) => ({ default: module.OilLab })));
const ReliabilityModule = lazy(() =>
  import('./pages/ReliabilityModule').then((module) => ({ default: module.ReliabilityModule }))
);
const TestingSuite = lazy(() => import('./pages/TestingSuite').then((module) => ({ default: module.TestingSuite })));
const TroubleshootingWizard = lazy(() =>
  import('./pages/TroubleshootingWizard').then((module) => ({ default: module.TroubleshootingWizard }))
);
const StandardsLibrary = lazy(() =>
  import('./pages/StandardsLibrary').then((module) => ({ default: module.StandardsLibrary }))
);
const LearningCentre = lazy(() =>
  import('./pages/LearningCentre').then((module) => ({ default: module.LearningCentre }))
);
const TechHub = lazy(() => import('./pages/TechHub').then((module) => ({ default: module.TechHub })));
const QuizPlatform = lazy(() => import('./pages/QuizPlatform').then((module) => ({ default: module.QuizPlatform })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((module) => ({ default: module.LegalPage })));

const LoadingIndicator = () => (
  <div className="flex min-h-[40vh] items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-secondary" />
  </div>
);

function App() {
  const navItems: NavItem[] = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Design', path: '/design-lab', icon: Gauge },
    { label: 'Diagnostics', path: '/oil-lab', icon: Activity },
    { label: 'Condition & Risk', path: '/reliability', icon: Gauge },
    { label: 'Testing & Commissioning', path: '/testing', icon: ClipboardCheck },
    { label: 'Troubleshooting', path: '/troubleshooting', icon: LifeBuoy },
    { label: 'Standards', path: '/standards', icon: BookOpen },
    { label: 'Learning', path: '/learning', icon: GraduationCap },
  ];

  return (
    <BrowserRouter>
      <Layout navItems={navItems}>
        <Suspense fallback={<LoadingIndicator />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/design-lab" element={<DesignLab />} />
            <Route path="/oil-lab" element={<OilLab />} />
            <Route path="/reliability" element={<ReliabilityModule />} />
            <Route path="/testing" element={<TestingSuite />} />
            <Route path="/troubleshooting" element={<TroubleshootingWizard />} />
            <Route path="/standards" element={<StandardsLibrary />} />
            <Route path="/learning" element={<LearningCentre />} />
            <Route path="/tech-hub" element={<TechHub />} />
            <Route path="/quiz" element={<QuizPlatform />} />
            <Route path="/legal/privacy" element={<LegalPage type="Privacy" />} />
            <Route path="/legal/terms" element={<LegalPage type="Terms" />} />
            <Route path="/legal/disclaimer" element={<LegalPage type="Disclaimer" />} />
            <Route path="/legal/cookies" element={<LegalPage type="Cookies" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
