const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`        <div className="absolute bottom-4 left-4 right-4 bg-[#110000]/60 border border-[#FFD700] p-4 backdrop-blur-md z-20">`,
`        <div className="absolute bottom-4 left-4 right-4 bg-[#110000] border border-[#FFD700] p-4 z-20">`
);

code = code.replace(
`      <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none bg-black/40 p-3 backdrop-blur-sm rounded-sm shadow-xl">`,
`      <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none bg-black p-3 border border-[#FFD700]/50 rounded-sm shadow-xl">`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
