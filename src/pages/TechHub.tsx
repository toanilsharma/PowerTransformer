import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link } from 'react-router-dom';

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

