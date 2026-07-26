const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010]">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute inset-0 w-full h-full object-cover filter contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none"></div>
        <div className="absolute bottom-4 left-4 right-4 bg-[#110000]/80 border border-[#FFD700] p-4 backdrop-blur-sm">
          <h2 className="text-[#FFD700] font-bold tracking-widest uppercase glitch" data-text="ACCESS GRANTED: RAIDEN">ACCESS GRANTED: RAIDEN</h2>
          <p className="text-[#FFD700] text-xs mt-2 font-mono">
            "We're a PMC. We don't need a reason to fight. We just need a paycheck." - Desperado Enforcement.LLC
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative crt border border-[#400010] shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col items-center justify-center">
      <canvas 
        ref={canvasRef} 
        className="absolute top-0 inset-x-0 w-full h-1/2 cursor-crosshair z-0"
        style={{ imageRendering: 'pixelated' }}
        onClick={() => {
          const canvas = canvasRef.current;
          if(canvas) { 
             const ctx = canvas.getContext('2d');
             if(ctx) {
               ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
               ctx.fillRect(0,0, canvas.width, canvas.height);
             }
          }
        }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none opacity-50">
        <div className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm lg:text-base mb-2 bg-transparent px-2 sm:px-4 py-1 text-center w-full break-words">
          DESPERADO ENFORCEMENT.LLC DECRYPTION... {Math.floor(progress)}%
        </div>
        <div className="w-full h-6 sm:h-8 border-2 border-[#FFD700] bg-transparent p-1">
          <div className="h-full bg-[#FFD700] transition-all duration-100 ease-linear" style={{ width: \`\${progress}%\` }}></div>
        </div>
      </div>
      <div className="relative z-10 mt-8 w-full h-1/3 flex justify-center pointer-events-none">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="max-h-full max-w-full object-contain filter contrast-125"
        />
      </div>
    </div>
  );`,
`  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010] flex flex-col bg-black">
        {/* Top half: Message */}
        <div className="w-full h-1/2 flex flex-col justify-center items-center bg-[#110000] border-b border-[#FFD700]">
          <h2 className="text-[#FFD700] font-bold tracking-widest uppercase glitch text-center px-4" data-text="ACCESS GRANTED: RAIDEN">ACCESS GRANTED: RAIDEN</h2>
          <p className="text-[#FFD700] text-[10px] mt-2 font-mono text-center px-4">
            "We're a PMC. We don't need a reason to fight. We just need a paycheck." - Desperado Enforcement.LLC
          </p>
        </div>
        
        {/* Bottom half: Raiden Image completely separate */}
        <div className="w-full h-1/2 relative overflow-hidden bg-black">
          <img 
            src={raidenImg} 
            alt="Raiden in Suit" 
            className="w-full h-full object-cover object-top filter contrast-125"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative crt border border-[#400010] shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col">
      {/* Top half: Matrix Canvas and Loading Text */}
      <div className="w-full h-1/2 relative flex flex-col items-center justify-center border-b border-[#400010]">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full cursor-crosshair z-0"
          style={{ imageRendering: 'pixelated' }}
          onClick={() => {
            const canvas = canvasRef.current;
            if(canvas) { 
               const ctx = canvas.getContext('2d');
               if(ctx) {
                 ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                 ctx.fillRect(0,0, canvas.width, canvas.height);
               }
            }
          }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none bg-black/60 p-2 border border-[#FFD700]/30 backdrop-blur-sm">
          <div className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm mb-2 text-center w-full break-words">
            DESPERADO ENFORCEMENT.LLC DECRYPTION... {Math.floor(progress)}%
          </div>
          <div className="w-full h-3 border border-[#FFD700] bg-transparent p-0.5">
            <div className="h-full bg-[#FFD700] transition-all duration-100 ease-linear" style={{ width: \`\${progress}%\` }}></div>
          </div>
        </div>
      </div>

      {/* Bottom half: Raiden Image entirely separate and isolated */}
      <div className="w-full h-1/2 relative flex justify-center items-center pointer-events-none bg-black overflow-hidden">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="w-full h-full object-cover object-top filter contrast-125"
        />
      </div>
    </div>
  );`);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
