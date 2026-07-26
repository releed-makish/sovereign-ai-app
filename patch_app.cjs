const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');
code = code.replace(
`    <div id="app-container" className="flex flex-col h-screen w-full bg-[#050505] text-[#cccccc] font-mono overflow-hidden border-[12px] border-[#220000] text-xs crt glitch-container relative">
      {/* GLOBAL BACKGROUND */}
      <img 
        src={raidenImg} 
        alt="Raiden Background" 
        className="absolute inset-0 w-full h-full object-cover filter contrast-125 opacity-20 pointer-events-none z-0"
      />
      
      {/* HEADER */}`,
`    <div id="app-container" className="flex flex-col h-screen w-full bg-[#050505] text-[#cccccc] font-mono overflow-hidden border-[12px] border-[#220000] text-xs crt glitch-container relative">
      {/* HEADER */}`
);
fs.writeFileSync('src/App.tsx', code);
