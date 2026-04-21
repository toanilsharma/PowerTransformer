const fs = require('fs');

const content = fs.readFileSync('src/components/EngineeringTools.tsx', 'utf8');

const imports = content.substring(0, content.indexOf('// --- Design Lab Component ---'));

const parts = [
  { name: 'DesignLab.tsx', start: '// --- Design Lab Component ---', end: '// --- Oil Analysis Lab ---' },
  { name: 'OilLab.tsx', start: '// --- Oil Analysis Lab ---', end: '// --- Reliability Module ---' },
  { name: 'ReliabilityModule.tsx', start: '// --- Reliability Module ---', end: '// --- Troubleshooting Wizard ---' },
  { name: 'TroubleshootingWizard.tsx', start: '// --- Troubleshooting Wizard ---', end: '// --- Testing & Diagnostics Suite ---' },
  { name: 'TestingSuite.tsx', start: '// --- Testing & Diagnostics Suite ---', end: null }
];

parts.forEach(part => {
  const startIdx = content.indexOf(part.start);
  const endIdx = part.end ? content.indexOf(part.end) : content.length;
  
  let componentCode = content.substring(startIdx, endIdx);
  
  // Note: we need to adapt imports. We can just use the common imports and update relative paths.
  let specificImports = imports.replace(/\.\/SharedUI/g, '../components/SharedUI');
  
  fs.writeFileSync(`src/pages/${part.name}`, specificImports + componentCode);
});
