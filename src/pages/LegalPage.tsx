import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link } from 'react-router-dom';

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
