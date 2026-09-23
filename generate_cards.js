const fs = require('fs');
const path = require('path');

const svg = fs.readFileSync('c:/Users/USER/Desktop/calmm/assets/images/reference/mobile/mood_mobile.svg', 'utf8');

// Ensure assets/images/moods directory exists
const moodsDir = 'c:/Users/USER/Desktop/calmm/assets/images/moods';
if (!fs.existsSync(moodsDir)) {
  fs.mkdirSync(moodsDir, { recursive: true });
}

// In mood_mobile.svg, each card is 156x115:
// Card 1: Calm -> x=33, y=279, w=156, h=115 (fill=#40856B)
// Card 2: Stressed -> x=205, y=279, w=156, h=115 (fill=#E2A38E)
// Card 3: Depressed -> x=32, y=412, w=156, h=115 (fill=#8FA3B5)
// Card 4: Frustrated -> x=205, y=412, w=156, h=115 (fill=#C88787)
// Card 5: Tired -> x=33, y=545, w=156, h=115 (fill=#BBAEA6)
// Card 6: Bored -> x=205, y=545, w=156, h=115 (fill=#A6A495)

// We can create 6 standalone clean SVG files with viewBox="x y 156 115"
// or viewBox="0 0 156 115" by wrapping the content or referencing mood_mobile.svg with viewBox!
const cards = [
  { name: 'calm', x: 33, y: 279, w: 156, h: 115, mood: 'Calm' },
  { name: 'stressed', x: 205, y: 279, w: 156, h: 115, mood: 'Stressed' },
  { name: 'depressed', x: 32, y: 412, w: 156, h: 115, mood: 'Depressed' },
  { name: 'frustrated', x: 205, y: 412, w: 156, h: 115, mood: 'Frustrated' },
  { name: 'tired', x: 33, y: 545, w: 156, h: 115, mood: 'Tired' },
  { name: 'bored', x: 205, y: 545, w: 156, h: 115, mood: 'Bored' }
];

cards.forEach(c => {
  // We can create an SVG file that contains the entire mood_mobile.svg but with viewBox adjusted to just this card!
  const cardSvg = `<svg width="${c.w}" height="${c.h}" viewBox="${c.x} ${c.y} ${c.w} ${c.h}" fill="none" xmlns="http://www.w3.org/2000/svg">
${svg.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '')}
</svg>`;
  fs.writeFileSync(path.join(moodsDir, `${c.name}.svg`), cardSvg);
  console.log(`Generated ${c.name}.svg`);
});

console.log('All card SVGs generated successfully!');
