const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010] overflow-hidden bg-black">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute inset-0 w-full h-full object-none object-bottom filter contrast-125 z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-10"></div>
        <div className="absolute bottom-4 left-4 right-4 bg-[#110000]/60 border border-[#FFD700] p-4 backdrop-blur-md z-20">
          <h2 className="text-[#FFD700] font-bold tracking-widest uppercase glitch" data-text="ACCESS GRANTED: RAIDEN">ACCESS GRANTED: RAIDEN</h2>
          <p className="text-[#FFD700] text-xs mt-2 font-mono">
            "We're a PMC. We don't need a reason to fight. We just need a paycheck." - Desperado Enforcement.LLC
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative crt shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col justify-center items-center">
      
      {/* Background Image filling the whole container, but NOT enlarged */}
      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute inset-0 w-full h-full object-none object-bottom filter contrast-125 opacity-70 z-0"
      />`,
`  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010] overflow-hidden bg-black flex flex-col justify-end items-center">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute bottom-0 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-10"></div>
        <div className="absolute bottom-4 left-4 right-4 bg-[#110000]/60 border border-[#FFD700] p-4 backdrop-blur-md z-20">
          <h2 className="text-[#FFD700] font-bold tracking-widest uppercase glitch" data-text="ACCESS GRANTED: RAIDEN">ACCESS GRANTED: RAIDEN</h2>
          <p className="text-[#FFD700] text-xs mt-2 font-mono">
            "We're a PMC. We don't need a reason to fight. We just need a paycheck." - Desperado Enforcement.LLC
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative crt shadow-[0_0_15px_rgba(255,215,0,0.2)] bg-black overflow-hidden flex flex-col justify-center items-center">
      
      {/* Background Image filling the whole container, but NOT enlarged */}
      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute bottom-0 w-[60%] h-[60%] object-contain object-bottom filter contrast-125 opacity-70 z-0"
      />`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
