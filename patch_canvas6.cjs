const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`      if (newCols > drops.length) {
        drops.push(...Array(newCols - drops.length).fill(0).map(() => Math.floor(Math.random() * (h / 14))));
      }`,
`      if (newCols > drops.length) {
        drops.push(...Array(newCols - drops.length).fill(0).map(() => Math.floor(Math.random() * (h / 2 / 14))));
      }`
);

code = code.replace(
`    const drops: number[] = Array(cols).fill(0).map(() => Math.floor(Math.random() * (h / 14)));`,
`    const drops: number[] = Array(cols).fill(0).map(() => Math.floor(Math.random() * (h / 2 / 14)));`
);

code = code.replace(
`        if (drops[i] * 14 > h && Math.random() > 0.95) { // increased reset chance slightly
          drops[i] = 0;
        }`,
`        if (drops[i] * 14 > h / 2 && Math.random() > 0.95) { // increased reset chance slightly
          drops[i] = 0;
        }`
);

code = code.replace(
`        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 z-0"
        />`,
`        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[80%] object-contain object-bottom filter contrast-125 z-0"
        />`
);

code = code.replace(
`      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 opacity-70 z-0"
      />`,
`      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[80%] object-contain object-bottom filter contrast-125 z-0"
      />`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
