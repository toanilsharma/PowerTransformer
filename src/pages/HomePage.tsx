import React from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

// Mock data for the hero chart
const dgaData = [
  { name: 'H2', value: 45, max: 100 },
  { name: 'CH4', value: 30, max: 100 },
  { name: 'C2H6', value: 15, max: 100 },
  { name: 'C2H4', value: 80, max: 100 },
  { name: 'C2H2', value: 5, max: 100 },
  { name: 'CO', value: 60, max: 100 },
];

export const HomePage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <div className="space-y-16">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Power Transformer Engineering Platform",
        "url": window.location.href,
        "potentialAction": {
          "@type": "SearchAction",
          "target": window.location.href + "?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }} />

      {/* Hero Section */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Copy & CTA */}
          <motion.div 
            className="max-w-xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-block px-3 py-1 bg-slate-800 rounded-full border border-slate-700 text-xs font-medium text-accent mb-6 tracking-wide uppercase">
               Global Engineering Standard
            </motion.div>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight">
              Power Transformer <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-200">Engineering Platform</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-lg text-slate-300 mb-10 leading-relaxed">
              The definitive resource for design, advanced diagnostics, DGA analysis, and reliability engineering. 
              Built for professionals, referencing <strong>IEC 60076</strong>, <strong>IEEE C57</strong>, and <strong>ISO 17025</strong>.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Button onClick={() => navigate('/design-lab')} className="bg-accent text-slate-900 hover:bg-amber-400 px-8 py-4 text-base shadow-lg shadow-amber-900/20">Open Design Lab</Button>
              <Button onClick={() => navigate('/oil-lab')} variant="secondary" className="px-8 py-4 text-base border border-slate-700 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-700">Run Diagnostics</Button>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Dashboard Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="hidden lg:block relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl"></div>
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 p-6 shadow-2xl relative overflow-hidden">
               <div className="flex justify-between items-center mb-6 border-b border-slate-700/50 pb-4">
                 <div>
                   <h3 className="font-bold text-white text-lg flex items-center gap-2">
                     <Activity size={18} className="text-accent" /> Live Asset Health
                   </h3>
                   <p className="text-xs text-slate-400">Dissolved Gas Analysis (DGA) Profile</p>
                 </div>
                 <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded border border-red-500/30 font-mono">
                   ALERT: C2H4 ↑
                 </span>
               </div>
               
               <div className="h-64 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                   <RadarChart cx="50%" cy="50%" outerRadius="70%" data={dgaData}>
                     <PolarGrid stroke="#334155" />
                     <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                     <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                     <Radar name="Current Sample" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                     <Tooltip 
                       contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                       itemStyle={{ color: '#60a5fa' }}
                     />
                   </RadarChart>
                 </ResponsiveContainer>
               </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust & Metrics Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-slate-200"
      >
         <div className="text-center p-4">
            <div className="text-3xl font-bold text-slate-900 mb-1">10k+</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Calculations</div>
         </div>
         <div className="text-center p-4">
            <div className="text-3xl font-bold text-slate-900 mb-1">15+</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Standards Supported</div>
         </div>
         <div className="text-center p-4">
            <div className="text-3xl font-bold text-slate-900 mb-1">99.9%</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Calculation Accuracy</div>
         </div>
         <div className="text-center p-4">
            <div className="text-3xl font-bold text-slate-900 mb-1">50+</div>
            <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Countries Used</div>
         </div>
      </motion.div>

      {/* Core Modules Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-3 gap-8"
      >
        <motion.div variants={itemVariants}>
          <motion.div 
            whileHover={{ scale: 1.03, y: -5 }}
            className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full" 
            onClick={() => navigate('/design-lab')}
          >
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors"><Zap size={28} /></div>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Design Engineering</h3>
            <p className="text-slate-600 leading-relaxed">Calculate ratings, losses, efficiency, and short-circuit mechanical forces per IEC 60076-5.</p>
          </motion.div>
        </motion.div>
        
        <motion.div variants={itemVariants}>
          <motion.div 
            whileHover={{ scale: 1.03, y: -5 }}
            className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full" 
            onClick={() => navigate('/oil-lab')}
          >
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors"><Activity size={28} /></div>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Oil Diagnostics</h3>
            <p className="text-slate-600 leading-relaxed">DGA interpretation using Duval Triangles and Rogers Ratios. Assess moisture, acidity, and BDV.</p>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <motion.div 
            whileHover={{ scale: 1.03, y: -5 }}
            className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer h-full" 
            onClick={() => navigate('/standards')}
          >
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors"><BookOpen size={28} /></div>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Standards Library</h3>
            <p className="text-slate-600 leading-relaxed">Access summaries and comparison tables for major international standards (IEC, IEEE, ASTM).</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Why This Platform Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-12 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
      >
         <div className="prose prose-slate max-w-none">
           <h3 className="text-3xl font-bold text-slate-900 mb-6">Why This Platform?</h3>
           <p className="text-slate-600 leading-relaxed text-lg">
             Power transformers are the most critical assets in transmission and distribution networks. 
             This platform bridges the gap between theoretical standards and practical field application.
           </p>
           <ul className="space-y-4 mt-8">
              <li className="flex items-start gap-4">
                <div className="p-2 bg-green-50 rounded-lg shrink-0 mt-1"><ShieldCheck className="text-green-500" size={24}/></div>
                <div>
                  <strong className="block text-slate-900 mb-1">Verified Algorithms</strong>
                  <span className="text-slate-600">Calculations based exactly on published international standards.</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-blue-50 rounded-lg shrink-0 mt-1"><Globe className="text-blue-500" size={24}/></div>
                <div>
                  <strong className="block text-slate-900 mb-1">Global Reach</strong>
                  <span className="text-slate-600">Seamlessly covering both IEC (Metric) and IEEE (Imperial) worlds.</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="p-2 bg-purple-50 rounded-lg shrink-0 mt-1"><Database className="text-purple-500" size={24}/></div>
                <div>
                  <strong className="block text-slate-900 mb-1">Data Privacy First</strong>
                  <span className="text-slate-600">All computations are done securely in your browser. No client data is stored on servers.</span>
                </div>
              </li>
           </ul>
         </div>
         <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200 rounded-full blur-[60px] opacity-50"></div>
            <Award className="text-accent mb-6 relative z-10" size={56} />
            <h4 className="text-2xl font-bold mb-3 text-slate-900 relative z-10">Certification Program</h4>
            <p className="text-slate-600 mb-8 max-w-sm relative z-10">Test your engineering knowledge with our interactive quiz and earn a verifiable digital badge.</p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative z-10">
              <Button onClick={() => navigate('/quiz')} variant="primary" className="px-8 py-3 shadow-lg">Start Assessment</Button>
            </motion.div>
         </div>
      </motion.div>
    </div>
  );
};
