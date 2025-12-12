import React, { useState } from 'react';
import { SetupStep } from './steps/SetupStep';
import { OptionsStep } from './steps/OptionsStep';
import { MachineStep } from './steps/MachineStep';
import { AppState, SetupData } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    step: 'setup',
    question: '',
    totalOptions: 3,
    pickCount: 1,
    options: [],
    results: []
  });

  const handleSetupComplete = (data: SetupData) => {
    setState(prev => ({
      ...prev,
      ...data,
      step: 'options'
    }));
  };

  const handleOptionsComplete = (options: string[]) => {
    setState(prev => ({
      ...prev,
      options,
      step: 'machine'
    }));
  };

  const handleBackToSetup = () => {
    setState(prev => ({
      ...prev,
      step: 'setup'
    }));
  };

  const handleRestart = () => {
    setState({
      step: 'setup',
      question: '',
      totalOptions: 3,
      pickCount: 1,
      options: [],
      results: []
    });
  };

  // Define SVG patterns for background
  const starPattern = `
    <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- 8-point star (thin lines) -->
      <path d="M50 20 L53 47 L80 50 L53 53 L50 80 L47 53 L20 50 L47 47 Z" fill="none" stroke="white" stroke-width="0.5" opacity="0.3"/>
      <!-- Smaller 4-point star -->
      <path d="M80 10 L82 18 L90 20 L82 22 L80 30 L78 22 L70 20 L78 18 Z" fill="white" opacity="0.4"/>
      <!-- Tiny dot -->
      <circle cx="20" cy="80" r="1" fill="white" opacity="0.3"/>
    </svg>
  `;

  const bgImage = `url("data:image/svg+xml,${encodeURIComponent(starPattern)}")`;

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-hidden relative">
      {/* Star Pattern Background */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-40"
        style={{ backgroundImage: bgImage, backgroundSize: '160px 160px' }}
      ></div>

      {/* Decorative large star (Fixed position like reference) */}
      <div className="fixed top-[-5%] left-[-5%] w-[300px] h-[300px] pointer-events-none z-0 opacity-20 text-white animate-spin-slow">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
           <path d="M100 0 L110 90 L200 100 L110 110 L100 200 L90 110 L0 100 L90 90 Z" fill="currentColor"/>
        </svg>
      </div>

      <div className="relative z-10 w-full h-full min-h-screen flex flex-col items-center">
        <main className="flex-1 w-full max-w-md p-6 flex flex-col h-full justify-center">
            {state.step === 'setup' && (
              <SetupStep onNext={handleSetupComplete} />
            )}
            {state.step === 'options' && (
              <OptionsStep 
                totalOptions={state.totalOptions} 
                onNext={handleOptionsComplete} 
                onBack={handleBackToSetup}
              />
            )}
            {state.step === 'machine' && (
              <MachineStep 
                question={state.question}
                options={state.options}
                pickCount={state.pickCount}
                onRestart={handleRestart}
              />
            )}
        </main>
      </div>
      
      <style>{`
        .animate-enter {
          animation: enter 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes enter {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }
        /* Hide scrollbar */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default App;
