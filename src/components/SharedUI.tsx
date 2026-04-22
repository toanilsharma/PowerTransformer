import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LucideIcon, Share2, AlertCircle, CheckCircle, Info, Menu, X, Linkedin, Twitter, Facebook, ChevronRight, Send, ChevronDown, Shield } from 'lucide-react';
import { NavItem } from '../types';
import { Link, useLocation } from 'react-router-dom';

// --- Components ---

export const Breadcrumb: React.FC<{ path: string[] }> = ({ path }) => (
  <div className="flex items-center text-xs text-slate-500 mb-6">
    <Link to="/" className="hover:text-secondary cursor-pointer">Home</Link>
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
        <button aria-label="Share on LinkedIn" onClick={() => openShare(links.linkedin)} className="p-2 text-blue-700 bg-blue-50 rounded hover:bg-blue-100 transition-colors" title="Share on LinkedIn"><Linkedin size={16} /></button>
        <button aria-label="Share on X" onClick={() => openShare(links.twitter)} className="p-2 text-sky-500 bg-sky-50 rounded hover:bg-sky-100 transition-colors" title="Share on X (Twitter)"><Twitter size={16} /></button>
        <button aria-label="Share on Facebook" onClick={() => openShare(links.facebook)} className="p-2 text-blue-800 bg-blue-50 rounded hover:bg-blue-100 transition-colors" title="Share on Facebook"><Facebook size={16} /></button>
        <button aria-label="Share on WhatsApp" onClick={() => openShare(links.whatsapp)} className="p-2 text-green-600 bg-green-50 rounded hover:bg-green-100 transition-colors" title="Share on WhatsApp"><Share2 size={16} /></button>
        <button aria-label="Share on Telegram" onClick={() => openShare(links.telegram)} className="p-2 text-sky-600 bg-sky-50 rounded hover:bg-sky-100 transition-colors" title="Share on Telegram"><Send size={16} /></button>
      </div>
    </div>
  );
};

export const StructuredData: React.FC<{ data: object }> = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const AdUnit: React.FC<{ format?: 'horizontal' | 'vertical' | 'square' }> = ({ format = 'horizontal' }) => {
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
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={14} />
        </motion.div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, type: "spring", stiffness: 300, damping: 20 }}
            className="absolute top-full left-0 w-64 pt-2 origin-top-left z-50"
          >
            <div className="bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden py-2">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const NavDropdownItem: React.FC<{ 
  label: string; 
  path: string; 
  active: boolean;
}> = ({ label, path, active }) => (
  <Link
    to={path}
    className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 flex items-center justify-between group ${
      active ? 'text-secondary font-semibold bg-blue-50' : 'text-slate-600'
    }`}
  >
    {label}
    {active && <CheckCircle size={14} />}
  </Link>
);


// --- Layout Component ---

export const Layout: React.FC<{ 
  navItems: NavItem[]; 
  children: React.ReactNode 
}> = ({ navItems, children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  // Group views for Mega Menu
  const engineeringTools = ['/design-lab', '/oil-lab', '/testing', '/troubleshooting'];
  const assetManagement = ['/reliability'];
  const knowledgeBase = ['/standards', '/learning', '/tech-hub', '/quiz'];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <header className="bg-primary/80 backdrop-blur-md text-white sticky top-0 z-50 shadow-lg border-b border-white/10 no-print">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 cursor-pointer select-none">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-amber-600 rounded flex items-center justify-center font-bold text-primary shadow-lg">⚡</div>
            <div>
              <h1 className="font-bold text-xl leading-none tracking-tight text-white">Knowledge Platform</h1>
              <span className="text-[10px] text-slate-400 tracking-[0.2em] uppercase font-medium">Power Transformer Engineering</span>
            </div>
          </Link>

          <nav className="hidden lg:flex gap-2">
             <Link 
                to="/"
                className={`px-3 py-2 rounded text-sm font-medium transition-all duration-200 hover:text-white ${currentPath === '/' ? 'text-white' : 'text-slate-300'}`}
             >
                Home
             </Link>

             <NavDropdown label="Engineering Tools" icon={Info} isActive={engineeringTools.includes(currentPath)}>
                <NavDropdownItem label="Design Lab" path="/design-lab" active={currentPath === '/design-lab'} />
                <NavDropdownItem label="Oil Diagnostics (DGA)" path="/oil-lab" active={currentPath === '/oil-lab'} />
                <NavDropdownItem label="Testing Suite" path="/testing" active={currentPath === '/testing'} />
                <NavDropdownItem label="Troubleshooting Wizard" path="/troubleshooting" active={currentPath === '/troubleshooting'} />
             </NavDropdown>

             <NavDropdown label="Asset Management" icon={Shield} isActive={assetManagement.includes(currentPath)}>
                <NavDropdownItem label="Asset Health Index" path="/reliability" active={currentPath === '/reliability'} />
                <NavDropdownItem label="MTBF & Reliability" path="/reliability" active={currentPath === '/reliability'} />
                <NavDropdownItem label="Risk Matrix" path="/reliability" active={currentPath === '/reliability'} />
             </NavDropdown>

             <NavDropdown label="Knowledge Base" icon={CheckCircle} isActive={knowledgeBase.includes(currentPath)}>
                <NavDropdownItem label="Standards Library" path="/standards" active={currentPath === '/standards'} />
                <NavDropdownItem label="Learning Centre" path="/learning" active={currentPath === '/learning'} />
                <NavDropdownItem label="Technology Hub" path="/tech-hub" active={currentPath === '/tech-hub'} />
                <NavDropdownItem label="Certification Quiz" path="/quiz" active={currentPath === '/quiz'} />
             </NavDropdown>
          </nav>

          <button aria-label="Toggle mobile menu" className="lg:hidden p-2 text-slate-300 hover:text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden fixed inset-x-0 top-16 z-40 bg-slate-900/95 backdrop-blur-md border-b border-white/10 overflow-hidden no-print"
          >
            <div className="p-4 space-y-6 overflow-y-auto max-h-[calc(100vh-4rem)]">
              <div className="space-y-2">
                 <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Tools</h4>
                 <Link to="/design-lab" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Design Lab</Link>
                 <Link to="/oil-lab" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Oil Diagnostics</Link>
                 <Link to="/reliability" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Asset Health Index</Link>
              </div>
              <div className="space-y-2">
                 <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Learn</h4>
                 <Link to="/standards" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Standards</Link>
                 <Link to="/quiz" onClick={() => setMobileMenuOpen(false)} className="block w-full text-left px-4 py-3 rounded text-slate-300 hover:bg-slate-800">Quiz</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col xl:flex-row gap-8">
        
        <aside className="hidden xl:block w-64 shrink-0 space-y-6 no-print">
          <div className="bg-white rounded-lg shadow-sm p-1 border border-slate-200">
            <div className="bg-slate-50 p-3 border-b border-slate-100 rounded-t">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Quick Tools</h4>
            </div>
            <div className="p-2 space-y-1">
              <Link to="/design-lab" className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">Rating Calculator</Link>
              <Link to="/oil-lab" className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">DGA Analysis</Link>
              <Link to="/testing" className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">Testing Guide</Link>
              <Link to="/reliability" className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors font-semibold text-secondary">Asset Health Index</Link>
              <Link to="/quiz" className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-secondary hover:bg-slate-50 rounded transition-colors">Certification Quiz</Link>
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

        <div className="flex-grow min-w-0">
           {children}
        </div>

        <aside className="hidden 2xl:block w-[300px] shrink-0 space-y-6 no-print">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 rounded-lg shadow-lg">
            <h4 className="font-bold text-lg mb-2">Weekly Newsletter</h4>
            <p className="text-xs text-blue-100 mb-4 leading-relaxed">Join 15,000+ engineers receiving the latest updates on transformer diagnostics and asset management.</p>
            <form>
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input id="newsletter-email" type="email" placeholder="work@email.com" className="w-full px-3 py-2 rounded text-sm text-slate-900 mb-2 border-0 focus:ring-2 ring-amber-400" />
              <Button type="submit" className="w-full bg-accent text-slate-900 hover:bg-amber-400" variant="primary">Subscribe Free</Button>
            </form>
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
               <a aria-label="LinkedIn" href="https://linkedin.com" target="_blank" className="p-2 bg-slate-800 rounded hover:bg-secondary hover:text-white cursor-pointer transition-colors"><Linkedin size={16}/></a>
               <a aria-label="X" href="https://twitter.com" target="_blank" className="p-2 bg-slate-800 rounded hover:bg-sky-500 hover:text-white cursor-pointer transition-colors"><Twitter size={16}/></a>
            </div>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Calculators</h5>
            <ul className="space-y-2">
              <li><Link to="/reliability" className="hover:text-white transition-colors">Asset Health Index</Link></li>
              <li><Link to="/design-lab" className="hover:text-white transition-colors">Design Lab</Link></li>
              <li><Link to="/oil-lab" className="hover:text-white transition-colors">Oil Analysis</Link></li>
              <li><Link to="/reliability" className="hover:text-white transition-colors">MTBF Calculator</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Knowledge Base</h5>
            <ul className="space-y-2">
              <li><Link to="/standards" className="hover:text-white transition-colors">Standards Library</Link></li>
              <li><Link to="/learning" className="hover:text-white transition-colors">Learning Centre</Link></li>
              <li><Link to="/tech-hub" className="hover:text-white transition-colors">Technology Hub</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Legal & Compliance</h5>
            <ul className="space-y-2">
              <li><Link to="/legal/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/legal/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link></li>
              <li><Link to="/legal/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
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