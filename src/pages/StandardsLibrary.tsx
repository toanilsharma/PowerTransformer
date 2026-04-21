import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link } from 'react-router-dom';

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

