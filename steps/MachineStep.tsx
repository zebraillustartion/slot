import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../components/Button';
import { audioManager } from '../utils/audio';

interface Props {
  question: string;
  options: string[];
  pickCount: number;
  onRestart: () => void;
}

export const MachineStep: React.FC<Props> = ({ question, options, pickCount, onRestart }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const [displayItems, setDisplayItems] = useState<string[]>([]);
  const spinIntervalRef = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Initialize display items (though primarily used for result/spin state now)
  useEffect(() => {
    setDisplayItems(Array(pickCount).fill('?'));
  }, [pickCount]);

  // Auto scroll to bottom when items update if it's a long list
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [displayItems, hasResult]);

  const getRandomItems = (count: number) => {
    const shuffled = [...options].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const handleSpin = () => {
    if (isSpinning) return;

    audioManager.resume();
    setIsSpinning(true);
    setHasResult(false);

    let speed = 50;
    let counter = 0;
    const maxSpins = 30;

    const spin = () => {
      const currentRandoms = getRandomItems(pickCount);
      setDisplayItems(currentRandoms);
      audioManager.playTick();
      counter++;
      
      if (counter < maxSpins) {
        if (counter > maxSpins - 5) {
          speed += 30;
        }
        spinIntervalRef.current = window.setTimeout(spin, speed);
      } else {
        finishSpin();
      }
    };

    spin();
  };

  const finishSpin = () => {
    const results = getRandomItems(pickCount);
    setDisplayItems(results);
    setIsSpinning(false);
    setHasResult(true);
    audioManager.playWin();
  };

  // Dynamic font size calculation based on number of items
  const getTextSizeClass = (count: number) => {
    if (count === 1) return 'text-5xl md:text-6xl';
    if (count <= 3) return 'text-3xl md:text-4xl';
    if (count <= 6) return 'text-2xl';
    return 'text-lg font-bold';
  };

  const textSizeClass = getTextSizeClass(displayItems.length);

  return (
    <div className="flex flex-col h-full py-2 animate-enter w-full overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
      
      {/* Top: Header Card (Fixed height) */}
      <div className="flex-none w-full bg-[#D4FF00] rounded-[2rem] p-5 text-black mb-4 relative overflow-hidden shadow-lg">
         {/* Decorative Star */}
         <div className="absolute -top-4 -right-4 text-black opacity-10 pointer-events-none">
           <svg width="100" height="100" viewBox="0 0 100 100">
             <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor"/>
           </svg>
         </div>
         
         <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
            <p className="text-[10px] font-black uppercase tracking-widest">当前问题</p>
         </div>
         <h2 className="text-xl font-black leading-tight break-words max-h-16 overflow-hidden text-ellipsis line-clamp-2">
           {question}
         </h2>
      </div>

      {/* Main Machine Area - Flex 1 to take remaining space */}
      <div className="flex-1 w-full flex flex-col min-h-0 mb-4">
        <div className={`
          relative w-full h-full rounded-[2rem] overflow-hidden transition-all duration-300
          bg-[#1C1C1E] border border-white/10 flex flex-col
          ${hasResult ? 'shadow-[0_0_30px_rgba(212,255,0,0.2)]' : ''}
        `}>
          
          {/* Card Header area */}
          <div className="flex-none p-4 border-b border-white/5 flex justify-between items-center bg-[#111] z-20">
             <span className="text-[#FF5D8F] font-bold tracking-wider text-xs flex items-center gap-2">
               <span>✦</span> DESTINY
             </span>
             <div className="flex gap-1">
               <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
               <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
             </div>
          </div>

          <div className="flex-1 relative w-full overflow-hidden">
             {/* Background Grid inside machine */}
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0" 
                 style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
             </div>

             {/* View 1: IDLE CLOUD - Floating Options */}
             {!isSpinning && !hasResult && (
               <div className="absolute inset-0 p-6 overflow-y-auto scrollbar-hide z-10">
                 <div className="flex flex-wrap justify-center items-center content-center min-h-full gap-3 opacity-90">
                   {options.map((opt, i) => (
                      <div 
                        key={i} 
                        className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm md:text-base font-bold text-gray-300 animate-float backdrop-blur-sm shadow-sm"
                        style={{ 
                          animationDelay: `${(i * 0.2) % 2}s`,
                          animationDuration: `${3 + (i % 3)}s` 
                        }}
                      >
                        {opt}
                      </div>
                   ))}
                 </div>
               </div>
             )}

             {/* View 2: SPINNING & RESULT - The Action Area */}
             {(isSpinning || hasResult) && (
               <div 
                  ref={listRef}
                  className="absolute inset-0 overflow-y-auto scrollbar-hide z-10 flex flex-col"
               >
                 <div className="flex-grow p-6 flex flex-col items-center justify-center gap-4 min-h-full">
                    {displayItems.map((item, idx) => (
                      <div key={idx} className="w-full text-center relative shrink-0 animate-enter">
                        <div className={`
                          font-black break-words transition-all duration-100 uppercase tracking-tight leading-tight
                          ${textSizeClass}
                          ${isSpinning ? 'blur-sm opacity-50 text-white scale-95' : 'opacity-100 scale-100'}
                          ${hasResult && !isSpinning ? 'text-[#D4FF00] drop-shadow-[0_0_10px_rgba(212,255,0,0.5)]' : 'text-white'}
                        `}>
                          {item}
                        </div>
                        {idx < displayItems.length - 1 && (
                          <div className="w-8 h-0.5 bg-[#333] mx-auto my-6 rounded-full"></div>
                        )}
                      </div>
                    ))}
                 </div>
               </div>
             )}
          </div>

          {/* Bottom decorative bar */}
          <div className="flex-none h-1.5 w-full bg-gradient-to-r from-[#D4FF00] via-[#FF5D8F] to-[#3b82f6]"></div>
        </div>
      </div>

      {/* Controls - Fixed at bottom */}
      <div className="flex-none w-full space-y-3">
        {!hasResult && !isSpinning && (
           <Button onClick={handleSpin} variant="action" className="w-full">
             开始转动
           </Button>
        )}

        {isSpinning && (
          <Button disabled variant="secondary" className="w-full text-gray-400">
            思考中...
          </Button>
        )}

        {hasResult && (
          <div className="grid grid-cols-2 gap-3 animate-enter">
             <Button onClick={handleSpin} variant="primary">
               再来一次
             </Button>
             <Button onClick={onRestart} variant="secondary">
               重置
             </Button>
          </div>
        )}
      </div>

    </div>
  );
};
