const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');
code = code.replace(/\\`\\\${progress}%\\`/g, '`${progress}%`');
fs.writeFileSync('src/components/HackingCanvas.tsx', code);
