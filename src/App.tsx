import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { 
  Activity, 
  BookOpen, 
  Calculator, 
  Home, 
  LifeBuoy, 
  ClipboardCheck
} from 'lucide-react';

import { NavItem } from './types';
import { Layout } from './components/SharedUI';

const HomePage = lazy(() => import('./pages/HomePage').then(module => ({ default: module.HomePage })));
const DesignLab = lazy(() => import('./pages/DesignLab').then(module => ({ default: module.DesignLab })));
const OilLab = lazy(() => import('./pages/OilLab').then(module => ({ default: module.OilLab })));
const ReliabilityModule = lazy(() => import('./pages/ReliabilityModule').then(module => ({ default: module.ReliabilityModule })));
const TroubleshootingWizard = lazy(() => import('./pages/TroubleshootingWizard').then(module => ({ default: module.TroubleshootingWizard })));
const TestingSuite = lazy(() => import('./pages/TestingSuite').then(module => ({ default: module.TestingSuite })));
const StandardsLibrary = lazy(() => import('./pages/StandardsLibrary').then(module => ({ default: module.StandardsLibrary })));
const LearningCentre = lazy(() => import('./pages/LearningCentre').then(module => ({ default: module.LearningCentre })));
const TechHub = lazy(() => import('./pages/TechHub').then(module => ({ default: module.TechHub })));
const QuizPlatform = lazy(() => import('./pages/QuizPlatform').then(module => ({ default: module.QuizPlatform })));
const LegalPage = lazy(() => import('./pages/LegalPage').then(module => ({ default: module.LegalPage })));

const LoadingIndicator = () => (
  <div className="flex items-center justify-center h-full min-h-[50vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

function App() {
  const navItems: NavItem[] = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Design Lab', path: '/design-lab', icon: Calculator },
    { label: 'Diagnostics', path: '/oil-lab', icon: Activity },
    { label: 'Testing', path: '/testing', icon: ClipboardCheck },
    { label: 'Standards', path: '/standards', icon: BookOpen },
    { label: 'Troubleshoot', path: '/troubleshooting', icon: LifeBuoy },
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
            <Route path="/troubleshooting" element={<TroubleshootingWizard />} />
            <Route path="/testing" element={<TestingSuite />} />
            <Route path="/standards" element={<StandardsLibrary />} />
            <Route path="/learning" element={<LearningCentre />} />
            <Route path="/tech-hub" element={<TechHub />} />
            <Route path="/quiz" element={<QuizPlatform />} />
            <Route path="/legal/privacy" element={<LegalPage type="Privacy" />} />
            <Route path="/legal/terms" element={<LegalPage type="Terms" />} />
            <Route path="/legal/disclaimer" element={<LegalPage type="Disclaimer" />} />
            <Route path="/legal/cookies" element={<LegalPage type="Cookies" />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;