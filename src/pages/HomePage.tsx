import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link, useNavigate } from 'react-router-dom';

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12">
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
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-block px-3 py-1 bg-slate-800 rounded-full border border-slate-700 text-xs font-medium text-accent mb-6 tracking-wide uppercase">
             Global Engineering Standard
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
            Power Transformer <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-200">Engineering Platform</span>
          </h2>
          <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-2xl">
            The definitive resource for design, advanced diagnostics, DGA analysis, and reliability engineering. 
            Built for professionals, referencing <strong>IEC 60076</strong>, <strong>IEEE C57</strong>, and <strong>ISO 17025</strong>.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button onClick={() => navigate('/design-lab')} className="bg-accent text-slate-900 hover:bg-amber-400 px-8 py-4 text-base shadow-lg shadow-amber-900/20">Open Design Lab</Button>
            <Button onClick={() => navigate('/oil-lab')} variant="secondary" className="px-8 py-4 text-base border border-slate-700">Run Diagnostics</Button>
          </div>
        </div>
      </div>

      {/* Core Modules Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer" onClick={() => navigate('/design-lab')}>
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors"><Zap size={28} /></div>
          <h3 className="font-bold text-xl text-slate-900 mb-3">Design Engineering</h3>
          <p className="text-slate-600 leading-relaxed">Calculate ratings, losses, efficiency, and short-circuit mechanical forces per IEC 60076-5.</p>
        </div>
        <div className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer" onClick={() => navigate('/oil-lab')}>
          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors"><Activity size={28} /></div>
          <h3 className="font-bold text-xl text-slate-900 mb-3">Oil Diagnostics</h3>
          <p className="text-slate-600 leading-relaxed">DGA interpretation using Duval Triangles and Rogers Ratios. Assess moisture, acidity, and BDV.</p>
        </div>
        <div className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer" onClick={() => navigate('/standards')}>
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors"><BookOpen size={28} /></div>
          <h3 className="font-bold text-xl text-slate-900 mb-3">Standards Library</h3>
          <p className="text-slate-600 leading-relaxed">Access summaries and comparison tables for major international standards (IEC, IEEE, ASTM).</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
         <div className="prose prose-slate max-w-none">
           <h3 className="text-2xl font-bold text-slate-900">Why This Platform?</h3>
           <p className="text-slate-600 leading-relaxed">
             Power transformers are the most critical assets in transmission and distribution networks. 
             This platform bridges the gap between theoretical standards and practical field application.
           </p>
           <ul className="space-y-3 mt-6">
              <li className="flex items-center gap-3 text-slate-700"><ShieldCheck className="text-green-500 shrink-0" size={20}/> <span><strong>Verified Algorithms:</strong> Calculations based on published standards.</span></li>
              <li className="flex items-center gap-3 text-slate-700"><Globe className="text-blue-500 shrink-0" size={20}/> <span><strong>Global Reach:</strong> Covering both IEC (Metric) and IEEE (Imperial) worlds.</span></li>
              <li className="flex items-center gap-3 text-slate-700"><Database className="text-purple-500 shrink-0" size={20}/> <span><strong>Data Privacy:</strong> No client data is stored on servers.</span></li>
           </ul>
         </div>
         <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 flex flex-col justify-center items-center text-center">
            <Award className="text-accent mb-4" size={48} />
            <h4 className="text-xl font-bold mb-2 text-slate-900">Certification Program</h4>
            <p className="text-slate-600 mb-6 max-w-xs">Test your knowledge with our engineering quiz and earn a digital badge.</p>
            <Button onClick={() => navigate('/quiz')} variant="outline">Start Assessment</Button>
         </div>
      </div>
    </div>
  );
};

