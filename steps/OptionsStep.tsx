import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { audioManager } from '../utils/audio';

interface Props {
  totalOptions: number;
  onNext: (options: string[]) => void;
  onBack: () => void;
}

export const OptionsStep: React.FC<Props> = ({ totalOptions, onNext, onBack }) => {
  const [inputs, setInputs] = useState<string[]>(Array(totalOptions).fill(''));

  // Fashion colors for the numbers badges
  const badgeColors = [
    'bg-[#D4FF00] text-black', // Acid Green
    'bg-[#FF5D8F] text-black', // Hot Pink
    'bg-[#3b82f6] text-white', // Blue
    'bg-white text-black',     // White
  ];

  const handleChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleSkip = () => {
    audioManager.resume();
    const defaultOptions = Array.from({ length: totalOptions }, (_, i) => `${i + 1}`);
    onNext(defaultOptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audioManager.resume();
    const finalOptions = inputs.map((val, idx) => 
      val.trim() === '' ? `${idx + 1}` : val.trim()
    );
    onNext(finalOptions);
  };

  return (
    <div className="flex flex-col h-full animate-enter w-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-black text-white">输入选项</h2>
          <p className="text-gray-400 text-sm">具体都是哪些选择？</p>
        </div>
        <button onClick={onBack} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
          ←
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-6 scrollbar-hide">
          {inputs.map((val, idx) => {
            const badgeClass = badgeColors[idx % badgeColors.length];
            return (
              <div key={idx} className="bg-[#1C1C1E] p-1 pr-4 rounded-full flex items-center gap-3 border border-white/5 animate-enter" style={{ animationDelay: `${idx * 0.05}s` }}>
                <div className={`w-12 h-12 ${badgeClass} rounded-full flex items-center justify-center font-black text-lg shadow-sm`}>
                  {idx + 1}
                </div>
                <Input 
                  value={val}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  placeholder={`选项 ${idx + 1}`}
                  className="!bg-transparent !border-none !p-0 !text-lg !font-medium focus:!shadow-none"
                />
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 mt-auto pt-4">
          <Button type="submit" variant="primary">
            确认并开始
          </Button>
          <Button type="button" onClick={handleSkip} variant="secondary">
            跳过 (直接使用数字)
          </Button>
        </div>
      </form>
    </div>
  );
};
