const fs = require('fs');
const path = require('path');

function chunkFile(filePath, isBinary = false, chunkSize = 55000) {
  const content = isBinary 
    ? fs.readFileSync(filePath).toString('base64')
    : fs.readFileSync(filePath, 'utf8');
  
  const chunks = [];
  for (let i = 0; i < content.length; i += chunkSize) {
    chunks.push(content.slice(i, i + chunkSize));
  }
  return chunks;
}

const cssChunks = chunkFile('dist/assets/index-CiMP1mHQ.css', false);
const jsChunks = chunkFile('dist/assets/index-Db6qJwKi.js', false);
const portraitChunks = chunkFile('public/chrislene-portrait.jpg', true);
const speakingChunks = chunkFile('public/chrislene-speaking.jpg', true);
const logoChunks = chunkFile('public/logo.png', true);

console.log(JSON.stringify({
  css: cssChunks.length,
  js: jsChunks.length,
  portrait: portraitChunks.length,
  speaking: speakingChunks.length,
  logo: logoChunks.length
}, null, 2));

const scratchDir = path.join(__dirname, 'scratch');
if (!fs.existsSync(scratchDir)) fs.mkdirSync(scratchDir, { recursive: true });

fs.writeFileSync(path.join(scratchDir, 'chunks_css.json'), JSON.stringify(cssChunks));
fs.writeFileSync(path.join(scratchDir, 'chunks_js.json'), JSON.stringify(jsChunks));
fs.writeFileSync(path.join(scratchDir, 'chunks_portrait.json'), JSON.stringify(portraitChunks));
fs.writeFileSync(path.join(scratchDir, 'chunks_speaking.json'), JSON.stringify(speakingChunks));
fs.writeFileSync(path.join(scratchDir, 'chunks_logo.json'), JSON.stringify(logoChunks));
