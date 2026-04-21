import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link } from 'react-router-dom';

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

