const fs = require('fs');

const files = [
  'src/pages/OilLab.tsx',
  'src/pages/ReliabilityModule.tsx',
  'src/pages/TestingSuite.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let counter = 1;
  
  // We look for <label className="input-label">Label Text</label>\s*<input type="..." ... />
  // This might be tricky. Let's just use a regex that finds <label ...>...</label> and <input ... />
  // Actually, I can replace all <label className="input-label"> with <label htmlFor="input-X" className="input-label">
  // and all <input ... className="input-field" /> with <input id="input-X" ... className="input-field" />
  // but they need to match.
  
  content = content.replace(/<label className="input-label">([^<]+)<\/label>\s*<input ([^>]+)>/g, (match, text, inputAttrs) => {
    const id = `input-${file.split('/').pop().replace('.tsx', '')}-${counter++}`;
    return `<label htmlFor="${id}" className="input-label">${text}</label>\n                      <input id="${id}" ${inputAttrs}>`;
  });

  fs.writeFileSync(file, content);
});

console.log('Fixed labels');
