const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute bottom-0 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 z-0"
        />`,
`        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 z-0"
        />`
);

code = code.replace(
`      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 opacity-70 z-0"
      />`,
`      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 opacity-70 z-0"
      />`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
