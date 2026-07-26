const fs = require('fs');
let code = fs.readFileSync('src/components/HackingCanvas.tsx', 'utf8');

code = code.replace(
`  const [progress, setProgress] = useState(0);`,
`  const [progress, setProgress] = useState(0);
  const progressTextRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);`
);

code = code.replace(
`      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);`,
`      if (currentProgress > 100) currentProgress = 100;
      
      if (progressTextRef.current && progressBarRef.current) {
        progressTextRef.current.innerText = \`DESPERADO ENFORCEMENT.LLC DECRYPTION... \${Math.floor(currentProgress)}%\`;
        progressBarRef.current.style.width = \`\${currentProgress}%\`;
      }`
);

code = code.replace(
`      {/* Loading Text */}
      <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none p-3 drop-shadow-2xl">
        <div className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm mb-2 text-center w-full break-words font-bold drop-shadow-md">
          DESPERADO ENFORCEMENT.LLC DECRYPTION... {Math.floor(progress)}%
        </div>
        <div className="w-full h-3 bg-black p-0.5">
          <div className="h-full bg-[#FFD700] transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(255,215,0,0.8)]" style={{ width: \`\${progress}%\` }}></div>
        </div>
      </div>`,
`      {/* Loading Text */}
      <div className="relative z-10 flex flex-col items-center justify-center w-[90%] sm:w-[80%] max-w-2xl pointer-events-none p-3 drop-shadow-2xl">
        <div ref={progressTextRef} className="text-[#FFD700] font-mono text-[10px] sm:text-xs md:text-sm mb-2 text-center w-full break-words font-bold drop-shadow-md">
          DESPERADO ENFORCEMENT.LLC DECRYPTION... 0%
        </div>
        <div className="w-full h-3 bg-black p-0.5">
          <div ref={progressBarRef} className="h-full bg-[#FFD700] transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(255,215,0,0.8)]" style={{ width: '0%' }}></div>
        </div>
      </div>`
);

fs.writeFileSync('src/components/HackingCanvas.tsx', code);
