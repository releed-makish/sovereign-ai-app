const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`  return (
    <div className="w-full h-full relative crt border border-[#400010] shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full cursor-crosshair z-0"`,
`  return (
    <div className="w-full h-full relative crt border border-[#400010] shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="absolute top-0 inset-x-0 w-full h-1/2 cursor-crosshair z-0"`);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
