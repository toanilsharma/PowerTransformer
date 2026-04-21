import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link } from 'react-router-dom';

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

