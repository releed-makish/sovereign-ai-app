const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`  return (
    <div className="w-full h-full relative crt shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col justify-center items-center">
      
      {/* Background Image filling the whole container, but NOT enlarged */}
      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 opacity-70 z-0"
      />

      {/* Matrix Canvas and Loading Text */}
      <div className="w-full max-w-lg h-64 relative flex flex-col items-center justify-center z-10 shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full cursor-crosshair z-0 mix-blend-screen opacity-90"
          style={{ imageRendering: 'pixelated' }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none bg-black/40 p-3 backdrop-blur-sm rounded-sm shadow-xl">
          <div className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm mb-2 text-center w-full break-words text-shadow-glow">
            DESPERADO ENFORCEMENT.LLC DECRYPTION... {Math.floor(progress)}%
          </div>
          <div className="w-full h-3 bg-black/50 p-0.5">
            <div className="h-full bg-[#FFD700] transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(255,215,0,0.8)]" style={{ width: \`\${progress}%\` }}></div>
          </div>
        </div>
      </div>

    </div>
  );`,
`  return (
    <div className="w-full h-full relative crt shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col justify-center items-center">
      
      {/* Background Image filling the whole container, but NOT enlarged */}
      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 opacity-70 z-0"
      />

      {/* Matrix Canvas filling the whole container */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full cursor-crosshair z-0 mix-blend-screen opacity-90"
        style={{ imageRendering: 'pixelated' }}
      />

      {/* Loading Text */}
      <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none bg-black/40 p-3 backdrop-blur-sm rounded-sm shadow-xl">
        <div className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm mb-2 text-center w-full break-words text-shadow-glow">
          DESPERADO ENFORCEMENT.LLC DECRYPTION... {Math.floor(progress)}%
        </div>
        <div className="w-full h-3 bg-black/50 p-0.5">
          <div className="h-full bg-[#FFD700] transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(255,215,0,0.8)]" style={{ width: \`\${progress}%\` }}></div>
        </div>
      </div>

    </div>
  );`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
