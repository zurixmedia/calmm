const fs = require('fs');

const svg = fs.readFileSync('c:/Users/USER/Desktop/calmm/assets/images/reference/mobile/mood_mobile.svg', 'utf8');

// Parse defs & clipPaths
const clipPaths = {};
const cpRegex = /<clipPath id="([^"]+)">([\s\S]*?)<\/clipPath>/g;
let m;
while ((m = cpRegex.exec(svg)) !== null) {
  clipPaths[m[1]] = m[2].trim();
}

// Parse groups with clipPath
const groupRegex = /<g clip-path="url\(#([^"]+)\)">([\s\S]*?)<\/g>/g;
const groups = {};
while ((m = groupRegex.exec(svg)) !== null) {
  groups[m[1]] = m[2].trim();
}

const cards = [
  {
    id: 'mood-calm',
    mood: 'Calm',
    sceneClass: 'mood-scene-calm',
    dotColor: '#40856B',
    viewBox: '33 279 156 115',
    svgContent: groups['clip1_5763_136']
  },
  {
    id: 'mood-stressed',
    mood: 'Stressed',
    sceneClass: 'mood-scene-stressed',
    dotColor: '#E2A38E',
    viewBox: '205 279 156 115',
    svgContent: groups['clip8_5763_136']
  },
  {
    id: 'mood-low',
    mood: 'Low',
    sceneClass: 'mood-scene-low',
    dotColor: '#8FA3B5',
    viewBox: '32 412 156 115',
    svgContent: groups['clip2_5763_136'],
    extraDefs: ['clip3_5763_136']
  },
  {
    id: 'mood-frustrated',
    mood: 'Frustrated',
    sceneClass: 'mood-scene-frustrated',
    dotColor: '#C88787',
    viewBox: '205 412 156 115',
    svgContent: groups['clip6_5763_136'],
    extraDefs: ['clip7_5763_136']
  },
  {
    id: 'mood-tired',
    mood: 'Tired',
    sceneClass: 'mood-scene-tired',
    dotColor: '#BBAEA6',
    viewBox: '33 545 156 115',
    svgContent: groups['clip4_5763_136']
  },
  {
    id: 'mood-bored',
    mood: 'Bored',
    sceneClass: 'mood-scene-bored',
    dotColor: '#A6A495',
    viewBox: '205 545 156 115',
    svgContent: groups['clip5_5763_136']
  }
];

let buttonsHtml = '';
cards.forEach(c => {
  let defsBlock = '';
  if (c.extraDefs && c.extraDefs.length > 0) {
    defsBlock = `\n                <defs>\n` + c.extraDefs.map(dId => `                  <clipPath id="${dId}">\n                    ${clipPaths[dId]}\n                  </clipPath>`).join('\n') + `\n                </defs>`;
  }

  buttonsHtml += `
          <!-- ${c.mood.toUpperCase()} -->
          <button class="mood-tile" data-mood="${c.mood}" type="button" id="${c.id}">
            <div class="mood-tile-scene ${c.sceneClass}" aria-hidden="true">
              <svg class="mood-landscape" viewBox="${c.viewBox}" preserveAspectRatio="xMidYMid slice" fill="none">${defsBlock}
                ${c.svgContent}
              </svg>
            </div>
            <div class="mood-tile-footer">
              <span class="mood-tile-dot" style="background:${c.dotColor}"></span>
              <span class="mood-tile-label">${c.mood}</span>
            </div>
          </button>\n`;
});

let indexHtml = fs.readFileSync('c:/Users/USER/Desktop/calmm/index.html', 'utf8');

// Replace everything inside <div id="mood-options" class="mood-card-grid" ...> ... </div>
const gridRegex = /(<div id="mood-options" class="mood-card-grid"[^>]*>)([\s\S]*?)(<\/div>\s*<\/div>\s*<\/section>)/;
if (gridRegex.test(indexHtml)) {
  indexHtml = indexHtml.replace(gridRegex, `$1\n${buttonsHtml}        $3`);
  fs.writeFileSync('c:/Users/USER/Desktop/calmm/index.html', indexHtml, 'utf8');
  console.log('Successfully updated index.html with all 6 exact SVG mood cards!');
} else {
  console.error('Could not match mood-options grid in index.html');
}
