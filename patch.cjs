const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`      {/* Top half: Matrix Canvas and Loading Text */}
      <div className="relative w-full h-1/2 flex flex-col items-center justify-center overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full cursor-crosshair z-0 opacity-80"
          style={{ imageRendering: 'pixelated' }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none opacity-90">
          <div className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm lg:text-base mb-2 bg-black/60 px-2 sm:px-4 py-1 text-center w-full break-words">
            DESPERADO ENFORCEMENT.LLC DECRYPTION... {Math.floor(progress)}%
          </div>
          <div className="w-full h-6 sm:h-8 border-2 border-[#FFD700] bg-transparent p-1">
            <div className="h-full bg-[#FFD700] transition-all duration-100 ease-linear" style={{ width: \`\${progress}%\` }}></div>
          </div>
        </div>
      </div>

      {/* Bottom half: Raiden's picture (Matrix does not cover this) */}
      <div className="relative w-full h-1/2 flex justify-center items-end pointer-events-none pb-1">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="max-h-full max-w-full object-contain filter contrast-125"
        />
      </div>`,
`      {/* Top section: Matrix Canvas and Loading Text */}
      <div className="relative w-full shrink-0 h-16 flex flex-col items-center justify-center overflow-hidden border-b border-[#400010]">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full cursor-crosshair z-0 opacity-80"
          style={{ imageRendering: 'pixelated' }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center w-[90%] pointer-events-none opacity-90">
          <div className="text-[#FFD700] font-mono text-[8px] sm:text-[10px] mb-1 bg-black/60 px-2 py-0.5 text-center w-full break-words">
            DESPERADO ENFORCEMENT.LLC DECRYPTION... {Math.floor(progress)}%
          </div>
          <div className="w-full h-2 sm:h-3 border border-[#FFD700] bg-transparent p-0.5">
            <div className="h-full bg-[#FFD700] transition-all duration-100 ease-linear" style={{ width: \`\${progress}%\` }}></div>
          </div>
        </div>
      </div>

      {/* Bottom section: Raiden's picture in a separate div */}
      <div className="relative w-full flex-1 flex justify-center items-center pointer-events-none bg-[#0a0000]">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="w-full h-full object-cover object-top filter contrast-125"
        />
      </div>`
);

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
    <div className="w-full h-full relative crt border border-[#400010] shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col items-center justify-between p-2">`,
`  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010] flex flex-col">
        {/* Top section: Access Granted */}
        <div className="relative w-full shrink-0 h-16 flex flex-col items-center justify-center overflow-hidden border-b border-[#400010] bg-[#110000]">
          <h2 className="text-[#FFD700] font-bold tracking-widest uppercase glitch text-xs text-center" data-text="ACCESS GRANTED: RAIDEN">ACCESS GRANTED: RAIDEN</h2>
        </div>

        {/* Bottom section: Raiden Image & Text */}
        <div className="relative w-full flex-1 flex flex-col justify-end pointer-events-none overflow-hidden bg-[#0a0000]">
          <img 
            src={raidenImg} 
            alt="Raiden in Suit" 
            className="absolute inset-0 w-full h-full object-cover object-top filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
          <div className="relative z-10 bg-[#110000]/90 border-t border-[#FFD700] p-2 backdrop-blur-md">
            <p className="text-[#FFD700] text-[9px] font-mono leading-tight">
              "We're a PMC. We don't need a reason to fight. We just need a paycheck." - Desperado Enforcement.LLC
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative crt border border-[#400010] shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col">`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
