const fs = require('fs');
const svg = fs.readFileSync('c:/Users/USER/Desktop/calmm/assets/images/reference/mobile/mood_mobile.svg', 'utf8');

// The 6 cards in mood_mobile.svg:
// Let's inspect the defs (clipPaths) and each group:
console.log('--- SVG LENGTH ---', svg.length);

// Let's parse all clipPath defs:
const defsMatch = svg.match(/<defs>([\s\S]*?)<\/defs>/);
console.log('Defs:', defsMatch ? defsMatch[1] : 'None');

// Let's write out a breakdown of lines in mood_mobile.svg
fs.writeFileSync('c:/Users/USER/Desktop/calmm/svg_lines.txt', svg);
