const fs = require('fs');
const path = require('path');

const svg = fs.readFileSync('c:/Users/USER/Desktop/calmm/assets/images/reference/mobile/mood_mobile.svg', 'utf8');

// Find all clipPaths
const clipPaths = {};
const cpRegex = /<clipPath id="([^"]+)">([\s\S]*?)<\/clipPath>/g;
let m;
while ((m = cpRegex.exec(svg)) !== null) {
  clipPaths[m[1]] = m[2];
}

// Find all groups with clipPath
const groupRegex = /<g clip-path="url\(#([^"]+)\)">([\s\S]*?)<\/g>/g;
const groups = {};
while ((m = groupRegex.exec(svg)) !== null) {
  groups[m[1]] = m[2];
}

console.log('Available clipPaths:', Object.keys(clipPaths));
console.log('Available groups:', Object.keys(groups));

// Let's define the 6 cards with their clipIds and viewBox:
const cardsConfig = [
  { id: 'calm', mood: 'Calm', clipId: 'clip1_5763_136', x: 33, y: 279, w: 156, h: 115 },
  { id: 'stressed', mood: 'Stressed', clipId: 'clip8_5763_136', x: 205, y: 279, w: 156, h: 115 },
  { id: 'depressed', mood: 'Low', alias: 'Depressed', clipId: 'clip2_5763_136', x: 32, y: 412, w: 156, h: 115 },
  { id: 'frustrated', mood: 'Frustrated', clipId: 'clip6_5763_136', x: 205, y: 412, w: 156, h: 115 },
  { id: 'tired', mood: 'Tired', clipId: 'clip4_5763_136', x: 33, y: 545, w: 156, h: 115 },
  { id: 'bored', mood: 'Bored', clipId: 'clip5_5763_136', x: 205, y: 545, w: 156, h: 115 }
];

const moodsDir = 'c:/Users/USER/Desktop/calmm/assets/images/moods';
if (!fs.existsSync(moodsDir)) fs.mkdirSync(moodsDir, { recursive: true });

cardsConfig.forEach(c => {
  const groupContent = groups[c.clipId] || '';
  const clipContent = clipPaths[c.clipId] || '';
  
  // Note: some cards also have secondary clip groups (like clip3 or clip7 for icons inside stressed/frustrated)
  // To ensure 100% fidelity without missing anything, we include all defs and the entire group or render with viewBox
  const cleanSvg = `<svg width="156" height="115" viewBox="${c.x} ${c.y} ${c.w} ${c.h}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    ${Object.entries(clipPaths).map(([id, content]) => `<clipPath id="${id}">${content}</clipPath>`).join('\n')}
  </defs>
  ${svg.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '').replace(/<rect width="393" height="852"[^>]*\/>/, '')}
</svg>`;
  
  fs.writeFileSync(path.join(moodsDir, `${c.id}.svg`), cleanSvg);
  console.log(`Saved ${c.id}.svg (viewBox: ${c.x} ${c.y} ${c.w} ${c.h})`);
});
