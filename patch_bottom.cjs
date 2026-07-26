const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010] overflow-hidden bg-black">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute inset-0 w-full h-full object-none object-center filter contrast-125 z-0"
        />`,
`  if (!loading) {
    return (
      <div className="w-full h-full relative crt glitch-container animate-fade-in border border-[#400010] overflow-hidden bg-black">
        <img 
          src={raidenImg} 
          alt="Raiden in Suit" 
          className="absolute inset-0 w-full h-full object-none object-bottom filter contrast-125 z-0"
        />`
);

code = code.replace(
`      {/* Background Image filling the whole container, but NOT enlarged */}
      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute inset-0 w-full h-full object-none object-center filter contrast-125 opacity-70 z-0"
      />`,
`      {/* Background Image filling the whole container, but NOT enlarged */}
      <img 
        src={raidenImg} 
        alt="Raiden in Suit" 
        className="absolute inset-0 w-full h-full object-none object-bottom filter contrast-125 opacity-70 z-0"
      />`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
