import fs from 'fs';

const path = 'c:/Users/amans/Downloads/indeora-nextjs/content/pages/destinations.jsx';
let content = fs.readFileSync(path, 'utf8');

// The class was changed to 'india-map-shell'
// Let's change it back to 'india-map-shell india-original-map'
content = content.replace(/className=\"india-map-shell\"/, 'className="india-map-shell india-original-map"');

// Let's re-insert the image before the SVG
content = content.replace(/<div className=\"india-map-stage\"><svg/, '<div className="india-map-stage"><img src="/india-map-vintage-lossless.webp" alt="Carte ancienne de l’Inde" width="1239" height="1270" decoding="async" loading="lazy" /><svg');

fs.writeFileSync(path, content);
console.log('Restored the original inverted map design!');
