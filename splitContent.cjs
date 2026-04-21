const fs = require('fs');

const content = fs.readFileSync('src/components/ContentPages.tsx', 'utf8');

const parts = [
  { name: 'HomePage.tsx', start: 'export const HomePage', end: 'export const StandardsLibrary' },
  { name: 'StandardsLibrary.tsx', start: 'export const StandardsLibrary', end: 'export const TechHub' },
  { name: 'TechHub.tsx', start: 'export const TechHub', end: 'export const QuizPlatform' },
  { name: 'QuizPlatform.tsx', start: 'export const QuizPlatform', end: 'export const LearningCentre' },
  { name: 'LearningCentre.tsx', start: 'export const LearningCentre', end: 'export const LegalPage' },
  { name: 'LegalPage.tsx', start: 'export const LegalPage', end: null }
];

const imports = `import React, { useState } from 'react';
import { SectionHeader, Card, Button, AdUnit, SocialShare, Alert, StructuredData } from '../components/SharedUI';
import { Activity, BookOpen, Zap, Award, Cpu, Database, Globe, FileCheck, ShieldCheck, Printer, ChevronRight, Lock, Scale, AlertTriangle, ChevronDown, Layers, Thermometer, Settings, Check } from 'lucide-react';
import { View } from '../types';
import { Link } from 'react-router-dom';
`;

parts.forEach(part => {
  const startIdx = content.indexOf(part.start);
  const endIdx = part.end ? content.indexOf(part.end) : content.length;
  let componentCode = content.substring(startIdx, endIdx);
  fs.writeFileSync(`src/pages/${part.name}`, imports + '\n' + componentCode);
});
