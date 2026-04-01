const fs = require('fs');
const path = require('path');

const dataPagePath = path.join(__dirname, 'src', 'app', 'data', 'page.tsx');
let sourceCode = fs.readFileSync(dataPagePath, 'utf8');

// Ensure the final footer bits match the 3D Agency exactly
sourceCode = sourceCode.replace('<span>Global Node Network</span>', '<span>Spline 3D</span>');
sourceCode = sourceCode.replace('<span>Zero-Trust</span>', '<span>Next.js</span>');
sourceCode = sourceCode.replace('<span>SOC2</span>', '<span>Vercel</span>');
sourceCode = sourceCode.replace('<span>ENCRYPTED AT REST</span>', '<span>Neuropsychology</span>');

fs.writeFileSync(dataPagePath, sourceCode);

const pages = [
  { name: 'flow', component: 'FlowPage', accent: '#8B5CF6' },
  { name: 'dental', component: 'DentalPage', accent: '#06B6D4' },
  { name: 'auto', component: 'AutoPage', accent: '#94A3B8' },
];

function hexToRgb(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}` : '0,0,0';
}

pages.forEach(p => {
  const pageDir = path.join(__dirname, 'src', 'app', p.name);
  if (!fs.existsSync(pageDir)) fs.mkdirSync(pageDir, { recursive: true });
  
  let newCode = sourceCode;
  
  newCode = newCode.replace(/export default function DataPage\(\)/g, `export default function ${p.component}()`);
  newCode = newCode.replace(/const ACCENT = "#38BDF8"; \/\/ Bright Blue for Data\/Tech/g, `const ACCENT = "${p.accent}"; // Brand Color for ${p.name}`);
  newCode = newCode.replace(/\/frames\/data\//g, `/frames/${p.name}/`);
  
  newCode = newCode.replace(/text-\[#38BDF8\]/g, `text-[${p.accent}]`);
  newCode = newCode.replace(/border-\[#38BDF8\]/g, `border-[${p.accent}]`);
  newCode = newCode.replace(/bg-\[#38BDF8\]/g, `bg-[${p.accent}]`);
  
  // Replace the exact RGB array in the pulse shadows!
  const rgb = hexToRgb(p.accent);
  newCode = newCode.replace(/56,189,248/g, rgb);

  fs.writeFileSync(path.join(pageDir, 'page.tsx'), newCode);
  console.log(`Successfully generated ${p.name}!`);
});
