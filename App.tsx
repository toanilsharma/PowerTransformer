import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  BookOpen, 
  Calculator, 
  Home, 
  LifeBuoy, 
  Shield,
  Cpu,
  Award,
  ClipboardCheck
} from 'lucide-react';

import { View, NavItem } from './types';
import { Layout } from './components/SharedUI';
import { DesignLab, OilLab, ReliabilityModule, TroubleshootingWizard, TestingSuite } from './components/EngineeringTools';
import { HomePage, StandardsLibrary, LearningCentre, LegalPage, TechHub, QuizPlatform } from './components/ContentPages';

function App() {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  // Navigation Configuration
  const navItems: NavItem[] = [
    { label: 'Home', view: View.HOME, icon: Home },
    { label: 'Design Lab', view: View.DESIGN_LAB, icon: Calculator },
    { label: 'Diagnostics', view: View.OIL_LAB, icon: Activity },
    { label: 'Testing', view: View.TESTING, icon: ClipboardCheck },
    { label: 'Standards', view: View.STANDARDS, icon: BookOpen },
    { label: 'Troubleshoot', view: View.TROUBLESHOOTING, icon: LifeBuoy },
  ];

  // SEO Title & Meta Update Logic
  useEffect(() => {
    const titles: Record<string, string> = {
      [View.HOME]: 'Power Transformer Engineering Platform | Global Standards',
      [View.DESIGN_LAB]: 'Design Calculator: Rating, Losses & Efficiency (IEC 60076)',
      [View.OIL_LAB]: 'DGA Analysis & Oil Quality Diagnostics (IEC 60599)',
      [View.TESTING]: 'Transformer Testing & Commissioning Guide',
      [View.STANDARDS]: 'International Standards Library (IEC, IEEE, ASTM)',
      [View.RELIABILITY]: 'Reliability Engineering & MTBF Tools',
      [View.TROUBLESHOOTING]: 'Transformer Troubleshooting Wizard',
      [View.TECH_HUB]: 'Technology Hub: Digital Twins & Ester Fluids',
      [View.QUIZ]: 'Engineering Certification Quiz'
    };
    
    document.title = titles[currentView] || 'Power Transformer Engineering Platform';
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderContent = () => {
    switch (currentView) {
      case View.HOME:
        return <HomePage setView={setCurrentView} />;
      case View.DESIGN_LAB:
        return <DesignLab />;
      case View.OIL_LAB:
        return <OilLab />;
      case View.TESTING:
        return <TestingSuite />;
      case View.TROUBLESHOOTING:
        return <TroubleshootingWizard />;
      case View.STANDARDS:
        return <StandardsLibrary />;
      case View.RELIABILITY:
        return <ReliabilityModule />;
      case View.LEARNING:
        return <LearningCentre />;
      case View.TECH_HUB:
        return <TechHub />;
      case View.QUIZ:
        return <QuizPlatform />;
      case View.LEGAL_PRIVACY:
        return <LegalPage type="Privacy" />;
      case View.LEGAL_TERMS:
        return <LegalPage type="Terms" />;
      case View.LEGAL_DISCLAIMER:
        return <LegalPage type="Disclaimer" />;
      case View.LEGAL_COOKIES:
        return <LegalPage type="Cookies" />;
      default:
        return <HomePage setView={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setCurrentView} navItems={navItems}>
      {renderContent()}
    </Layout>
  );
}

export default App;
