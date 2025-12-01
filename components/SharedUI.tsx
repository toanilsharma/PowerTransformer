
import React from 'react';
import { LucideIcon, Share2, AlertCircle, CheckCircle, Info, Menu, X, Linkedin, Twitter, Facebook, ChevronRight, Send, ChevronDown, Shield } from 'lucide-react';
import { View, NavItem } from '../types';

// --- Components ---

export const Breadcrumb: React.FC<{ path: string[] }> = ({ path }) => (
  <div className="flex items-center text-xs text-slate-500 mb-6">
    <span className="hover:text-secondary cursor-pointer">Home</span>
    {path.map((item, i) => (
      <React.Fragment key={i}>
        <ChevronRight size={12} className="mx-2" />
        <span className={i === path.length - 1 ? "text-slate-800 font-medium" : "hover:text-secondary cursor-pointer"}>{item}</span>
      </React.Fragment>
    ))}
  </div>
);

export const SectionHeader: React.FC<{ title: string; subtitle?: string; breadcrumbs?: string[] }> = ({ title, subtitle, breadcrumbs }) => (
  <div className="mb-8 border-b border-slate-200 pb-4">
    {breadcrumbs && <Breadcrumb path={breadcrumbs} />}
    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{title}</h2>
    {subtitle && <p className="text-slate-600 mt-2 text-lg">{subtitle}</p>}
  </div>
);

export const Card: React.FC<{ title: string; children: React.ReactNode; className?: string; action?: React.ReactNode }> = ({ title, children, className, action }) => (
  <div className={`bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden ${className}`}>
    <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
      <h3 className="font-semibold text-slate-800">{title}</h3>
      {action}
    </div>
    <div className="p-6">
      {children}
    </div>
  </div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'secondary' | 'danger' }> = ({ 
  className, 
  variant = 'primary', 
  ...props 
}) => {
  const baseStyle = "px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2 text-sm";
  const variants = {
    primary: "bg-secondary text-white hover:bg-blue-600 shadow-sm",
    secondary: "bg-slate-800 text-white hover:bg-slate-900 shadow-sm",
    outline: "border border-slate-300 text-slate-700 hover:bg-slate-50",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props} />
  );
};

export const Tabs: React.FC<{ tabs: string[]; activeTab: string; onChange: (tab: string) => void }> = ({ tabs, activeTab, onChange }) => (
  <div className="flex border-b border-slate-200 mb-6 overflow-x-auto">
    {tabs.map(tab => (
      <button
        key={tab}
        onClick={() => onChange(tab)}
        className={`px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
          activeTab === tab 
            ? 'border-secondary text-secondary' 
            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
        }`}
      >
        {tab}
      </button>
    ))}
  </div>
);

export const SocialShare: React.FC<{ url?: string, title?: string }> = ({ 
  url = window.location.href, 
  title = "Check out this Power Transformer Engineering Platform" 
}) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`
  };

  const openShare = (network: string) => {
    window.open(network, '_blank', 'width=600,height=400');
  };

  return (
    <div className="flex items-center gap-2 mt-8 pt-6 border-t border-slate-100 no-print">
      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Share Engineering Data</span>
      <div className="flex gap-2">
        <button onClick={() => openShare(links.linkedin)} className="p-2 text-blue-700 bg-blue-50 rounded hover:bg-blue-100 transition-colors" title="Share on LinkedIn"><Linkedin size={16} /></button>
        <button onClick={() => openShare(links.twitter)} className="p-2 text-sky-500 bg-sky-50 rounded hover:bg-sky-100 transition-colors" title="Share on X (Twitter)"><Twitter size={16} /></button>
        <button onClick={() => openShare(links.facebook)} className="p-2 text-blue-800 bg-blue-50 rounded hover:bg-blue-100 transition-colors" title="Share on Facebook"><Facebook size={16} /></button>
        <button onClick={() => openShare(links.whatsapp)} className="p-2 text-green-600 bg-green-50 rounded hover:bg-green-100 transition-colors" title="Share on WhatsApp"><Share2 size={16} /></button>
        <button onClick={() => openShare(links.telegram)} className="p-2 text-sky-600 bg-sky-50 rounded hover:bg-sky-100 transition-colors" title="Share on Telegram"><Send size={16} /></button>
      </div>
    </div>
  );
};

export const StructuredData: React.FC<{ data: object }> = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const AdUnit: React.FC<{ format?: 'horizontal' | 'vertical' | 'square' }> = ({ format = 'horizontal' }) => {
  // AdUnit kept for compatibility if needed, but rendering nothing as requested to remove banners.
  // To completely remove visual elements, we return null or an empty fragment.
  // If the user wants to re-enable later, they can uncomment the code.
  return null;
};

export const Alert: React.FC<{ type: 'info' | 'warning' | 'success' | 'error'; message: string; title?: string }> = ({ type, message, title }) => {
  const styles = {
    info: "bg-blue-50 text-blue-800 border-blue-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
    success: "bg-green-50 text-green-800 border-green-200",
    error: "bg-red-50 text-red-800 border-red-200"
  };
  const icons = {
    info: <Info size={20} />,
    warning: <AlertCircle size={20} />,
    success: <CheckCircle size={20} />,
    error: <AlertCircle size={20} />
  };

  return (
    <div className={`flex items-start gap-3 p-4 rounded-md border ${styles[type]}`}>
      <div className="shrink-0 mt-0.5">{icons[type]}</div>
      <div>
        {title && <h5 className="font-bold text-sm mb-1">{title}</h5>}
        <p className="text-sm opacity-90 leading-relaxed">{message}</p>
      </div>
    </div>
  );
};

// --- Navigation Components ---

export const NavDropdown: React.FC<{ 
  label: string; 
  icon: React.FC<any>; 
  isActive: boolean;
  children: React.ReactNode 
}> = ({ label, icon: Icon, isActive, children }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button 
        className={`px-3 py-2 rounded text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
          isActive || isOpen
            ? 'bg-slate-800 text-white shadow-inner' 
            : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
        }`}
      >
        <Icon size={16} className={isActive ? 'text-accent' : 'opacity-70'} />
        {label}
        <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      <div 
        className={`absolute top-full left-0 w-64 pt-2 transition-all duration-200 origin-top-left z-50 ${
          isOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
        }`}
      >
        <div className="bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden py-2">
          {children}
        </div>
      </div>
    </div>
  );
};

export const NavDropdownItem: React.FC<{ 
  label: string; 
  view: View; 
  onClick: (v: View) => void;
  active: boolean;
}> = ({ label, view, onClick, active }) => (
  <button
    onClick={() => onClick(view)}
    className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center justify-between group ${
      active ? 'text-secondary font-semibold bg-blue-50' : 'text-slate-600'
    }`}
  >
    {label}
    {active && <CheckCircle size={14} />}
  </button>
);


// --- Layout Component ---

export const Layout: React.FC<{ 
  currentView: View; 
  setView: (v: View) => void; 
  navItems: NavItem[]; 
  children: React.ReactNode 
}> = ({ currentView, setView, navItems, children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Group views for Mega Menu
  const engineeringTools = [View.DESIGN_LAB, View.OIL_LAB, View.TESTING, View.TROUBLESHOOTING];
  const assetManagement = [View.RELIABILITY]; // Reliability view contains Asset Health Index
  const knowledgeBase = [View.STANDARDS, View.LEARNING, View.TECH_HUB, View.QUIZ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      {/* Top Navigation */}
      <header className="bg-primary text-white sticky top-0 z-50 shadow-lg border-b border-slate-800 no-print">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => setView(View.HOME)}>
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-amber-600 rounded flex items-center justify-center font-bold text-primary shadow-lg">⚡</div>
            <div>
              <h1 className="font-bold text-xl leading-none tracking-tight text-white">Knowledge Platform</h1>
              <span className="text-[10px] text-slate-400 tracking-[0.2em] uppercase font-medium">Power Transformer Engineering</span>
            </div>
          </div>

          {/* Desktop Nav - Mega Menu */}
          <nav className="hidden lg:flex gap-2">
             <button 
                onClick={() => setView(View.HOME)}
                className={`px-3 py-2 rounded text-sm font-medium transition-all duration-200 hover:text-white ${currentView === View.HOME ? 'text-white' : 'text-slate-300'}`}
             >
                Home
             </button>

             <NavDropdown label="Engineering Tools" icon={Info} isActive={engineeringTools.includes(currentView)}>
                <NavDropdownItem label="Design Lab" view={View.DESIGN_LAB} onClick={setView} active={currentView === View.DESIGN_LAB} />
                <NavDropdownItem label="Oil Diagnostics (DGA)" view={View.OIL_LAB} onClick={setView} active={currentView === View.OIL_LAB} />
                <NavDropdownItem label="Testing Suite" view={View.TESTING} onClick={setView} active={currentView === View.TESTING} />
                <NavDropdownItem label="Troubleshooting Wizard" view={View.TROUBLESHOOTING} onClick={setView} active={currentView === View.TROUBLESHOOTING} />
             </NavDropdown>

             <NavDropdown label="Asset Management" icon={Shield} isActive={assetManagement.includes(currentView)}>
                <NavDropdownItem label="Asset Health Index" view={View.RELIABILITY} onClick={setView} active={currentView === View.RELIABILITY} />
                <NavDropdownItem label="MTBF & Reliability" view={View.RELIABILITY} onClick={setView} active={currentView === View.RELIABILITY} />
                <NavDropdownItem label="Risk Matrix" view={View.RELIABILITY} onClick={setView} active={currentView === View.RELIABILITY} />
             </NavDropdown>

             <NavDropdown label="Knowledge Base" icon={CheckCircle} isActive={knowledgeBase.includes(currentView)}>
                <NavDropdownItem label="Standards Library" view={View.STANDARDS} onClick={setView} active={currentView === View.STANDARDS} />
                <NavDropdownItem label="Learning Centre" view={View.LEARNING} onClick={setView} active={currentView === View.LEARNING} />
                <NavDropdownItem label="Technology Hub" view={View.TECH_HUB} onClick={setView} active={currentView === View.TECH_HUB} />
                <NavDropdownItem label="Certification Quiz" view={View.QUIZ} onClick={setView} active={currentView === View.QUIZ} />
             </NavDropdown>
          </nav>

          <button className="lg:hidden p-2 text-slate-300 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 overflow-y-auto no-print">
          <div className="p-4 space-y-6">
            <div className="space-y-2">
               <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Tools</h4>
               <button onClick={() => { setView(View.DESIGN_LAB); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Design Lab</button>
               <button onClick={() => { setView(View.OIL_LAB); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Oil Diagnostics</button>
               <button onClick={() => { setView(View.RELIABILITY); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Asset Health Index</button>
            </div>
            <div className="space-y-2">
               <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Learn</h4>
               <button onClick={() => { setView(View.STANDARDS); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Standards</button>
               <button onClick={() => { setView(View.QUIZ); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Quiz</button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col xl:flex-row gap-8">
        
        {/* Sidebar (Left) - Navigation */}
        <aside className="hidden xl:block w-64 shrink-0 space-y-6 no-print">
          <div className="bg-white rounded-lg shadow-sm p-1 border border-slate-200">
            <div className="bg-slate-50 p-3 border-b border-slate-100 rounded-t">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Quick Tools</h4>
            </div>
            <div className="p-2 space-y-1">
              <button onClick={() => setView(View.DESIGN_LAB)} className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">Rating Calculator</button>
              <button onClick={() => setView(View.OIL_LAB)} className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">DGA Analysis</button>
              <button onClick={() => setView(View.TESTING)} className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">Testing Guide</button>
              <button onClick={() => setView(View.RELIABILITY)} className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors font-semibold text-secondary">Asset Health Index</button>
              <button onClick={() => setView(View.QUIZ)} className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">Certification Quiz</button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 border border-slate-200">
            <h4 className="font-bold text-slate-800 mb-4 text-xs uppercase tracking-wider">Standards Ref</h4>
            <ul className="text-xs space-y-3 text-slate-500">
              <li className="flex justify-between border-b border-slate-100 pb-1"><span>IEC 60076</span> <span className="font-mono text-[10px] bg-slate-100 px-1 rounded">GEN</span></li>
              <li className="flex justify-between border-b border-slate-100 pb-1"><span>IEC 60599</span> <span className="font-mono text-[10px] bg-slate-100 px-1 rounded">DGA</span></li>
              <li className="flex justify-between border-b border-slate-100 pb-1"><span>IEEE C57.104</span> <span className="font-mono text-[10px] bg-slate-100 px-1 rounded">GAS</span></li>
              <li className="flex justify-between pb-1"><span>ISO 17025</span> <span className="font-mono text-[10px] bg-slate-100 px-1 rounded">LAB</span></li>
            </ul>
          </div>
        </aside>

        {/* Center Content */}
        <div className="flex-grow min-w-0">
           {children}
        </div>

        {/* Right Sidebar (Ads/Social) */}
        <aside className="hidden 2xl:block w-[300px] shrink-0 space-y-6 no-print">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 rounded-lg shadow-lg">
            <h4 className="font-bold text-lg mb-2">Weekly Newsletter</h4>
            <p className="text-xs text-blue-100 mb-4 leading-relaxed">Join 15,000+ engineers receiving the latest updates on transformer diagnostics and asset management.</p>
            <input type="email" placeholder="work@email.com" className="w-full px-3 py-2 rounded text-sm text-slate-900 mb-2 border-0 focus:ring-2 ring-amber-400" />
            <Button className="w-full bg-accent text-slate-900 hover:bg-amber-400" variant="primary">Subscribe Free</Button>
          </div>
          <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
             <h4 className="font-bold text-slate-800 text-sm mb-3">Trending Topics</h4>
             <div className="flex flex-wrap gap-2">
               <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full hover:bg-slate-200 cursor-pointer">#PartialDischarge</span>
               <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full hover:bg-slate-200 cursor-pointer">#EsterOil</span>
               <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full hover:bg-slate-200 cursor-pointer">#DGA</span>
               <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full hover:bg-slate-200 cursor-pointer">#SmartGrid</span>
             </div>
          </div>
        </aside>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800 text-sm relative overflow-hidden no-print">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-accent to-secondary"></div>
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-primary">⚡</div>
               <h5 className="text-white font-bold text-lg">PT-ENG</h5>
            </div>
            <p className="leading-relaxed text-slate-500">A world-class engineering platform designed for power system professionals, commissioning agents, and asset managers.</p>
            <div className="flex gap-4 mt-4">
               <a href="https://linkedin.com" target="_blank" className="p-2 bg-slate-800 rounded hover:bg-secondary hover:text-white cursor-pointer transition-colors"><Linkedin size={16}/></a>
               <a href="https://twitter.com" target="_blank" className="p-2 bg-slate-800 rounded hover:bg-sky-500 hover:text-white cursor-pointer transition-colors"><Twitter size={16}/></a>
            </div>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Calculators</h5>
            <ul className="space-y-2">
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.RELIABILITY)}>Asset Health Index</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.DESIGN_LAB)}>Design Lab</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.OIL_LAB)}>Oil Analysis</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.RELIABILITY)}>MTBF Calculator</li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Knowledge Base</h5>
            <ul className="space-y-2">
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.STANDARDS)}>Standards Library</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.LEARNING)}>Learning Centre</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.TECH_HUB)}>Technology Hub</li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Legal & Compliance</h5>
            <ul className="space-y-2">
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.LEGAL_PRIVACY)}>Privacy Policy</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.LEGAL_TERMS)}>Terms of Service</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.LEGAL_DISCLAIMER)}>Disclaimer</li>
              <li className="cursor-pointer hover:text-white transition-colors" onClick={() => setView(View.LEGAL_COOKIES)}>Cookie Policy</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-center text-xs">
          <p>© {new Date().getFullYear()} Power Transformer Engineering Platform. All Rights Reserved.</p>
          <p className="mt-1 font-medium text-slate-500">Created by Anil Sharma</p>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
            Disclaimer: The engineering tools and information provided on this platform are for educational and preliminary estimation purposes only. 
            Results should not be used as the sole basis for critical asset management decisions. Always consult IEC/IEEE standards and certified professionals.
          </p>
        </div>
      </footer>
    </div>
  );
};
