const fs = require('fs');
const svg = fs.readFileSync('c:/Users/USER/Desktop/calmm/assets/images/reference/mobile/mood_mobile.svg', 'utf8');

// Let's print out what elements exist in mood_mobile.svg
const lines = svg.split('\n');
console.log('Total lines:', lines.length);

// Let's find rects with rx=20
const rectRegex = /<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" rx="20" fill="([^"]+)"/g;
let match;
while ((match = rectRegex.exec(svg)) !== null) {
  console.log(`Card Rect: x=${match[1]}, y=${match[2]}, w=${match[3]}, h=${match[4]}, fill=${match[5]}`);
}

// Let's find all groups with clip-path
const clipGroups = svg.match(/<g clip-path="url\(#clip\d+_[^"]+\)">[\s\S]*?<\/g>/g) || [];
console.log('Total clip groups:', clipGroups.length);

clipGroups.forEach((cg, idx) => {
  console.log(`\n=== Clip Group ${idx} ===`);
  console.log(cg.slice(0, 400));
});
