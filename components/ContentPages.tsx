
import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from './SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';

export const HomePage = ({ setView }: { setView: (v: any) => void }) => (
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
          <Button onClick={() => setView('DESIGN_LAB')} className="bg-accent text-slate-900 hover:bg-amber-400 px-8 py-4 text-base shadow-lg shadow-amber-900/20">Open Design Lab</Button>
          <Button onClick={() => setView('OIL_LAB')} variant="secondary" className="px-8 py-4 text-base border border-slate-700">Run Diagnostics</Button>
        </div>
      </div>
    </div>

    {/* Core Modules Grid */}
    <div className="grid md:grid-cols-3 gap-8">
      <div className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer" onClick={() => setView('DESIGN_LAB')}>
        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors"><Zap size={28} /></div>
        <h3 className="font-bold text-xl text-slate-900 mb-3">Design Engineering</h3>
        <p className="text-slate-600 leading-relaxed">Calculate ratings, losses, efficiency, and short-circuit mechanical forces per IEC 60076-5.</p>
      </div>
      <div className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer" onClick={() => setView('OIL_LAB')}>
        <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors"><Activity size={28} /></div>
        <h3 className="font-bold text-xl text-slate-900 mb-3">Oil Diagnostics</h3>
        <p className="text-slate-600 leading-relaxed">DGA interpretation using Duval Triangles and Rogers Ratios. Assess moisture, acidity, and BDV.</p>
      </div>
      <div className="group p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer" onClick={() => setView('STANDARDS')}>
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
          <Button onClick={() => setView('QUIZ')} variant="outline">Start Assessment</Button>
       </div>
    </div>
  </div>
);

export const StandardsLibrary = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));

  const checklists = [
    {
      id: "iec60076-1",
      title: "IEC 60076-1: Design & Routine Tests Checklist",
      items: [
        { id: "c1-1", text: "Rating Plate: Check kVA, Voltage Ratio, Vector Group, %Z." },
        { id: "c1-2", text: "Winding Resistance: Measured on all taps (Cold)." },
        { id: "c1-3", text: "Voltage Ratio: Verified on all taps vs Nameplate." },
        { id: "c1-4", text: "Vector Group: Phase displacement confirmed (e.g. Dyn11)." },
        { id: "c1-5", text: "Losses: Load Loss & No-Load Loss within tolerance." },
        { id: "c1-6", text: "Oil Leak Test: Tank pressure test passed." }
      ]
    },
    {
      id: "iec60076-3",
      title: "IEC 60076-3: Insulation & Dielectric Checklist",
      items: [
        { id: "c3-1", text: "Applied Voltage (Separate Source) Test passed." },
        { id: "c3-2", text: "Induced Voltage Withstand (IVPD) Test passed." },
        { id: "c3-3", text: "Partial Discharge (PD) < Specified Limit (e.g. 300pC)." },
        { id: "c3-4", text: "Lightning Impulse (LI) Test: Wave shape verified." },
        { id: "c3-5", text: "Bushings: Insulation levels match winding BIL." }
      ]
    }
  ];

  return (
    <div className="space-y-6">
    <SectionHeader title="International Standards Library" subtitle="Key references for Transformer Engineering." breadcrumbs={['Home', 'Standards']} />
    
    <Card title="IEC 60076 Series">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-bold">
            <tr>
              <th className="py-3 px-4 text-left">Code</th>
              <th className="py-3 px-4 text-left">Title / Scope</th>
              <th className="py-3 px-4 text-left">Key Parameters</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100">
            {[
              { code: 'IEC 60076-1', title: 'General', param: 'Rating, Tapping, Connection' },
              { code: 'IEC 60076-2', title: 'Temperature Rise', param: 'Oil/Winding Limits (60K/65K)' },
              { code: 'IEC 60076-3', title: 'Insulation Levels', param: 'Dielectric Tests, PD Limits' },
              { code: 'IEC 60076-5', title: 'Short Circuit', param: 'Ability to withstand dynamic forces' },
              { code: 'IEC 60076-7', title: 'Loading Guide', param: 'Thermal models, overloading' },
              { code: 'IEC 60076-18', title: 'SFRA', param: 'Frequency Response Analysis' },
            ].map((std, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4 font-mono text-primary font-bold">{std.code}</td>
                <td className="py-3 px-4 text-slate-700 font-medium">{std.title}</td>
                <td className="py-3 px-4 text-slate-500">{std.param}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>

    <Card title="Diagnostic & Oil Standards">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-bold">
            <tr>
              <th className="py-3 px-4 text-left">Code</th>
              <th className="py-3 px-4 text-left">Organization</th>
              <th className="py-3 px-4 text-left">Description</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100">
             <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-bold font-mono">IEC 60599</td><td>IEC</td><td>Interpretation of DGA gases in service.</td></tr>
             <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-bold font-mono">IEC 60422</td><td>IEC</td><td>Supervision and maintenance of mineral insulating oils.</td></tr>
             <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-bold font-mono">IEEE C57.104</td><td>IEEE</td><td>Guide for interpretation of gases in oil-immersed transformers.</td></tr>
             <tr className="hover:bg-slate-50"><td className="py-3 px-4 font-bold font-mono">ASTM D3612</td><td>ASTM</td><td>Test Method for Analysis of Gases Dissolved in Electrical Insulating Oil.</td></tr>
          </tbody>
        </table>
      </div>
    </Card>

    {/* Compliance Checklists Section */}
    <div className="pt-6">
      <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
         <FileCheck className="text-secondary" size={24} /> 
         Interactive Compliance Checklists
      </h3>
      <div className="grid md:grid-cols-2 gap-6">
        {checklists.map(list => (
           <Card key={list.id} title={list.title}>
              <ul className="space-y-1">
                 {list.items.map(item => (
                    <li 
                      key={item.id} 
                      onClick={() => toggle(item.id)}
                      className="flex items-start gap-3 p-3 rounded cursor-pointer hover:bg-slate-50 transition-all select-none group"
                    >
                       <div className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${checked[item.id] ? 'bg-green-500 border-green-500 text-white' : 'border-slate-300 bg-white group-hover:border-blue-400'}`}>
                          {checked[item.id] && <Check size={14} strokeWidth={3} />}
                       </div>
                       <span className={`text-sm ${checked[item.id] ? 'text-slate-400 line-through' : 'text-slate-700 font-medium'}`}>
                          {item.text}
                       </span>
                    </li>
                 ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
                 <span>{list.items.filter(i => checked[i.id]).length} / {list.items.length} Completed</span>
                 <button onClick={() => {
                    const newChecked = {...checked};
                    list.items.forEach(i => delete newChecked[i.id]);
                    setChecked(newChecked);
                 }} className="text-slate-400 hover:text-red-500 transition-colors font-medium">Reset</button>
              </div>
           </Card>
        ))}
      </div>
    </div>

    <SocialShare />
  </div>
  );
};

export const TechHub = () => (
   <div className="space-y-6">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Future of Transformer Technology: Digital Twins & Ester Fluids",
        "author": "Power Transformer Engineering Platform",
        "publisher": "PT-ENG"
      }} />
      <SectionHeader title="Technology & Innovation Hub" subtitle="Modern advancements in power system equipment." breadcrumbs={['Home', 'Tech Hub']} />
      
      <div className="grid md:grid-cols-2 gap-8">
         <Card title="Digital Twins">
            <div className="bg-slate-100 h-48 rounded mb-4 flex items-center justify-center"><Cpu size={48} className="text-slate-300" /></div>
            <h4 className="font-bold text-lg mb-2 text-slate-800">Real-time Thermal Modeling</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
               Using fiber-optic sensors and dynamic loading data to create a digital replica of the transformer's thermal state, allowing for dynamic rating optimization (DLR).
            </p>
         </Card>
         <Card title="Ester Fluids (Natural & Synthetic)">
            <div className="bg-slate-100 h-48 rounded mb-4 flex items-center justify-center"><Activity size={48} className="text-slate-300" /></div>
            <h4 className="font-bold text-lg mb-2 text-slate-800">Eco-friendly Dielectrics</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
               Ester oils (K-class) offer higher fire points ({'>'}300°C) and biodegradability compared to mineral oil, making them ideal for offshore and urban substations.
            </p>
         </Card>
      </div>
      
      <Card title="Online DGA Monitoring">
         <h4 className="font-bold text-lg mb-2 text-slate-800">Multi-Gas Analysis</h4>
         <p className="text-slate-600 leading-relaxed">
            Multi-gas online monitors use photo-acoustic spectroscopy or gas chromatography to detect fault gases (H2, C2H2) in real-time, preventing catastrophic failures.
            This moves maintenance strategy from Time-Based (TBM) to Condition-Based (CBM).
         </p>
      </Card>
      <SocialShare />
   </div>
);

export const QuizPlatform = () => {
   const [score, setScore] = useState(0);
   const [finished, setFinished] = useState(false);
   const questions = [
      { q: "What is the primary gas generated during arcing in oil?", a: "Acetylene (C2H2)", opts: ["Hydrogen", "Methane", "Acetylene", "Ethane"] },
      { q: "Which vector group is most common for distribution transformers?", a: "Dyn11", opts: ["YNd1", "Dyn11", "Yy0", "Zd0"] },
      { q: "What is the maximum top oil temperature rise for standard IEC transformers?", a: "60 K", opts: ["50 K", "55 K", "60 K", "65 K"] },
      { q: "Which test detects mechanical deformation of windings?", a: "SFRA", opts: ["Insulation Resistance", "SFRA", "Tan Delta", "TTR"] },
      { q: "According to IEC 60422, what is the min BDV for >170kV equipment?", a: ">50 kV", opts: [">30 kV", ">40 kV", ">50 kV", ">70 kV"] },
   ];

   const check = (ans: string, correct: string) => {
      if (ans === correct) setScore(s => s + 1);
   };

   return (
      <div className="max-w-3xl mx-auto space-y-6">
         <SectionHeader title="Engineering Certification Quiz" subtitle="Test your knowledge against international standards." breadcrumbs={['Home', 'Quiz']} />
         
         {!finished ? (
            <div className="space-y-8">
               {questions.map((q, i) => (
                  <Card key={i} title={`Question ${i+1}`}>
                     <h4 className="font-medium text-lg mb-4 text-slate-800">{q.q}</h4>
                     <div className="grid md:grid-cols-2 gap-3">
                        {q.opts.map(opt => (
                           <button key={opt} onClick={() => check(opt, q.a)} className="p-3 text-left border rounded hover:bg-slate-50 focus:bg-blue-50 focus:border-blue-500 focus:ring-1 ring-blue-500 transition-all text-slate-700 text-sm">
                              {opt}
                           </button>
                        ))}
                     </div>
                  </Card>
               ))}
               <Button onClick={() => setFinished(true)} className="w-full py-3">Submit Assessment</Button>
            </div>
         ) : (
            <Card title="Assessment Results">
               <div className="text-center py-8">
                  <div className="text-6xl font-bold text-accent mb-4">{Math.round((score / questions.length) * 100)}%</div>
                  <p className="text-slate-600 mb-6">You scored {score} out of {questions.length}.</p>
                  {score >= questions.length - 1 ? (
                     <Alert type="success" message="Excellent! You have demonstrated mastery of the basics. You are ready for advanced diagnostics." />
                  ) : (
                     <Alert type="warning" message="Review the Learning Centre materials and try again." />
                  )}
                  <div className="flex gap-4 justify-center mt-8">
                     <Button onClick={() => window.print()} variant="outline"><Printer size={16} className="mr-2"/> Print Certificate</Button>
                     <Button onClick={() => { setFinished(false); setScore(0); }}>Try Again</Button>
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-100">
                     <SocialShare title={`I scored ${Math.round((score / questions.length) * 100)}% on the Transformer Engineering Quiz!`} />
                  </div>
               </div>
            </Card>
         )}
      </div>
   );
}

export const LearningCentre = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  const modules = [
    { 
      title: "Magnetic Circuit Engineering", 
      icon: Zap,
      desc: "Flux density, Core construction, and No-load losses.",
      content: (
         <div className="space-y-4">
            <h4 className="font-bold text-slate-800">Core Construction</h4>
            <p>
               The magnetic core is built from <strong>Cold Rolled Grain Oriented (CRGO)</strong> silicon steel. 
               Modern transformers use Hi-B grade steel with laser scribing to reduce hysteresis and eddy current losses.
            </p>
            <h4 className="font-bold text-slate-800">Flux Density Formulas</h4>
            <div className="bg-slate-100 p-4 rounded font-mono text-xs">
               E = 4.44 · f · N · A · B_max
            </div>
            <p>Where E is voltage, f is frequency, N is turns, A is cross-section area, and B_max is peak flux density (typically 1.7 Tesla for power transformers).</p>
            <h4 className="font-bold text-slate-800">Design Constraints</h4>
            <ul className="list-disc list-inside text-sm space-y-1">
               <li>Saturation limit of steel (~2.03 Tesla).</li>
               <li>Inrush current magnitude.</li>
               <li>Noise (Magnetostriction).</li>
            </ul>
         </div>
      )
    },
    { 
      title: "Winding Design & Electromagnetics", 
      icon: Layers,
      desc: "Disc/Helical windings, Transposition, and Short-circuit forces.",
      content: (
         <div className="space-y-4">
            <h4 className="font-bold text-slate-800">Winding Types</h4>
            <ul className="list-disc list-inside text-sm space-y-1">
               <li><strong>Disc:</strong> High voltage applications. High series capacitance.</li>
               <li><strong>Helical:</strong> Low voltage, high current. Uses CTC (Continuously Transposed Conductors) to reduce eddy losses.</li>
               <li><strong>Layer:</strong> Used in smaller distribution units.</li>
            </ul>
            <h4 className="font-bold text-slate-800">Short Circuit Forces</h4>
            <p>Fault currents generate massive mechanical stress (Lorentz forces) proportional to square of current ($I^2$).</p>
            <ul className="list-disc list-inside text-sm space-y-1">
               <li><strong>Radial Forces:</strong> Tend to crush inner windings (Buckling) and burst outer windings (Hoop stress).</li>
               <li><strong>Axial Forces:</strong> Tend to telescope windings or bend clamping structures.</li>
            </ul>
         </div>
      )
    },
    { 
      title: "Thermal Management & Cooling", 
      icon: Thermometer,
      desc: "ONAN/ONAF/ODAF modes, Hot-spot calculation, and Aging.",
      content: (
         <div className="space-y-4">
            <h4 className="font-bold text-slate-800">Cooling Classes (IEC 60076-2)</h4>
            <p>Four letter code: Internal Medium / Internal Circ. / External Medium / External Circ.</p>
            <ul className="list-disc list-inside text-sm space-y-1">
               <li><strong>ONAN:</strong> Oil Natural, Air Natural. Base rating.</li>
               <li><strong>ONAF:</strong> Oil Natural, Air Forced (Fans). Typically 133% of ONAN.</li>
               <li><strong>ODAF:</strong> Oil Directed (Pumps), Air Forced. Directed flow into winding blocks.</li>
            </ul>
            <h4 className="font-bold text-slate-800">Thermal Limits</h4>
            <p>Standard limits: Top Oil Rise 60K, Winding Rise 65K. <br/> Hot spot should not exceed 110°C during continuous operation to prevent bubbling and accelerated aging (Arrhenius law).</p>
         </div>
      )
    },
    { 
      title: "Insulation Coordination & Dielectrics", 
      icon: ShieldCheck,
      desc: "BIL, SIL, PD, and Creepage distance.",
      content: (
         <div className="space-y-4">
            <h4 className="font-bold text-slate-800">Insulation Levels</h4>
            <p>Designed to withstand:</p>
            <ul className="list-disc list-inside text-sm space-y-1">
               <li><strong>LI (Lightning Impulse):</strong> fast front transient (1.2/50 µs).</li>
               <li><strong>SI (Switching Impulse):</strong> slow front transient (250/2500 µs).</li>
               <li><strong>ACSD:</strong> AC Source Withstand.</li>
            </ul>
            <h4 className="font-bold text-slate-800">Partial Discharge (PD)</h4>
            <p>
               Localized dielectric breakdown in voids. PD erodes solid insulation over time. 
               Limit for EHV transformers: &lt; 300 pC @ 1.5 Um/sqrt(3).
            </p>
         </div>
      )
    },
    { 
      title: "Tap Changers (OLTC)", 
      icon: Settings,
      desc: "Selector switches, Diverter switches, and Vacuum technology.",
      content: (
         <div className="space-y-4">
            <h4 className="font-bold text-slate-800">Principle</h4>
            <p>OLTCs change the turns ratio without interrupting the load current. They regulate bus voltage.</p>
            <h4 className="font-bold text-slate-800">Technologies</h4>
            <ul className="list-disc list-inside text-sm space-y-1">
               <li><strong>In-Tank (Oil):</strong> Arcing occurs in oil. Requires filtration.</li>
               <li><strong>Vacuum:</strong> Arcing in vacuum interrupter. Maintenance-free for 300k ops.</li>
               <li><strong>Resistor vs Reactor:</strong> Resistor type (high speed) used in Europe/Asia. Reactor type used in USA.</li>
            </ul>
         </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Professional Transformer Engineering Manual",
        "description": "Advanced guide to magnetic circuits, windings, thermal design, and dielectrics.",
        "provider": { "@type": "Organization", "name": "PT-ENG Platform" }
      }} />
      <SectionHeader title="Professional Technical Manual" subtitle="Advanced engineering modules for industrial application." breadcrumbs={['Home', 'Learning']} />
      
      <div className="space-y-4">
        {modules.map((m, i) => (
          <div key={i} className="bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-300">
             <div 
               className={`p-6 flex justify-between items-center cursor-pointer hover:bg-slate-50 ${expanded === i ? 'bg-slate-50 border-b border-slate-100' : ''}`}
               onClick={() => setExpanded(expanded === i ? null : i)}
             >
                <div className="flex items-center gap-4">
                   <div className={`p-2 rounded ${expanded === i ? 'bg-secondary text-white' : 'bg-slate-100 text-slate-600'}`}>
                      <m.icon size={24} />
                   </div>
                   <div>
                      <h4 className="font-bold text-slate-800 text-lg">{m.title}</h4>
                      <p className="text-sm text-slate-500">{m.desc}</p>
                   </div>
                </div>
                <ChevronDown className={`text-slate-400 transition-transform duration-300 ${expanded === i ? 'rotate-180' : ''}`} />
             </div>
             
             {expanded === i && (
                <div className="p-6 bg-slate-50 text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in slide-in-from-top-2">
                   {m.content}
                </div>
             )}
          </div>
        ))}
      </div>
      
      <Card title="Failure Analysis Library (Case Studies)">
        <div className="space-y-6">
           <div className="border-l-4 border-red-500 pl-4">
              <h5 className="font-bold text-base text-red-700 mb-1">Case 1: Dielectric Failure due to Corrosive Sulphur</h5>
              <p className="text-sm text-slate-600">
                 <strong>Mechanism:</strong> Reaction between sulphur species (DBDS) and copper windings creates Copper Sulphide (Cu2S).
                 Cu2S is conductive and migrates into paper layers, reducing dielectric strength until flashover.
                 <br/><strong>Prevention:</strong> Passivator addition (Irgamet 39) or oil reclamation.
              </p>
           </div>
           <div className="border-l-4 border-red-500 pl-4">
              <h5 className="font-bold text-base text-red-700 mb-1">Case 2: Bushing Thermal Runaway</h5>
              <p className="text-sm text-slate-600">
                 <strong>Mechanism:</strong> Moisture ingress into OIP (Oil Impregnated Paper) bushing increases Tan Delta.
                 Dielectric losses generate heat {'>'} heat dissipation {`->`} Temp rises {`->`} Tan Delta rises further {`->`} Runaway {`->`} Explosion.
                 <br/><strong>Diagnostic:</strong> C1/C2 Capacitance and Power Factor monitoring.
              </p>
           </div>
        </div>
      </Card>
      <SocialShare />
    </div>
  );
}

export const LegalPage = ({ type }: { type: 'Privacy' | 'Terms' | 'Disclaimer' | 'Cookies' }) => {
  const content = {
    Privacy: {
      title: "Privacy Policy",
      text: "We respect your privacy. This platform does not collect personal identifiable information (PII) stored on our servers. All engineering calculations are performed client-side in your browser. We use cookies solely for analytical purposes to improve user experience."
    },
    Terms: {
      title: "Terms & Conditions",
      text: "By using this Engineering Platform, you agree that the tools provided are for estimation and educational purposes only. While we adhere to IEC/IEEE standards, results must be verified by certified professional engineers before implementation on live high-voltage assets."
    },
    Disclaimer: {
      title: "Engineering Disclaimer",
      text: "The calculations, diagnostics, and recommendations provided by this software are based on general international standards (IEC 60076, IEEE C57, etc.). They do not replace official manufacturer manuals, site-specific protocols, or the judgement of a qualified Professional Engineer (PE). The developers assume no liability for equipment failure or safety incidents resulting from the use of this tool."
    },
    Cookies: {
      title: "Cookie Policy",
      text: "We use essential cookies to maintain your session state (e.g., keeping your calculation inputs active while you switch tabs). We may use third-party cookies (Google AdSense, Analytics) to serve relevant advertisements and analyze traffic patterns."
    }
  };

  const data = content[type];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <SectionHeader title={data.title} breadcrumbs={['Home', 'Legal']} />
      <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 prose prose-slate max-w-none">
        <p className="lead">{data.text}</p>
        
        <h4 className="font-bold text-slate-900 mt-6 mb-2">Compliance Statement</h4>
        <p className="text-sm text-slate-600">
          This platform adheres to GDPR and CCPA regulations regarding user data transparency. 
          Content is generated in accordance with Google AdSense Publisher Policies, ensuring high-value engineering information without prohibited content.
        </p>

        <div className="mt-8 p-4 bg-slate-50 rounded border border-slate-100 text-xs text-slate-500 flex items-center gap-3">
           {type === 'Privacy' && <Lock size={16} />}
           {type === 'Disclaimer' && <AlertTriangle size={16} />}
           {type === 'Terms' && <Scale size={16} />}
           <span>Last Updated: {new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};
