import React, { useState } from 'react';
import { SetupData } from '../types';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { audioManager } from '../utils/audio';

interface Props {
  onNext: (data: SetupData) => void;
}

export const SetupStep: React.FC<Props> = ({ onNext }) => {
  const [question, setQuestion] = useState('');
  const [totalOptions, setTotalOptions] = useState<string>('3');
  const [pickCount, setPickCount] = useState<string>('1');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audioManager.resume();
    
    const total = parseInt(totalOptions);
    const pick = parseInt(pickCount);

    if (!question.trim()) {
      setError('请输入您的问题');
      return;
    }
    if (isNaN(total) || total < 2) {
      setError('至少需要2个选项');
      return;
    }
    if (isNaN(pick) || pick < 1) {
      setError('至少抽取1个');
      return;
    }
    if (pick > total) {
      setError('抽取数量不能多于选项总数');
      return;
    }

    onNext({ question, totalOptions: total, pickCount: pick });
  };

  return (
    <div className="flex flex-col h-full animate-enter w-full">
      <header className="mb-8">
        <h1 className="text-5xl font-black text-white leading-tight">
          Destiny<br/>
          <span className="text-[#D4FF00]">Slots</span> 
          <span className="text-2xl align-top ml-2 text-[#FF5D8F]">✦</span>
        </h1>
        <p className="text-gray-400 mt-2 font-medium tracking-wide">
          命运决策助手
        </p>
      </header>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Card 1: Question - Acid Green highlight */}
        <div className="bg-[#1C1C1E] p-6 rounded-[2rem] border border-white/10 group focus-within:border-[#D4FF00] transition-colors">
            <Input 
              label="你的问题"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例如：今晚吃什么？"
              autoFocus
              className="!bg-transparent !border-none !p-0 !text-2xl !placeholder-gray-600 !mt-2 focus:!shadow-none"
            />
        </div>
        
        {/* Card 2: Options Count - Blue highlight - Full Width */}
        <div className="bg-[#1C1C1E] p-5 rounded-[2rem] border border-white/10 flex flex-col focus-within:border-[#3b82f6] transition-colors">
          <label className="text-xs font-bold text-[#3b82f6] uppercase mb-1">选项数量</label>
          <div className="flex items-baseline gap-2">
            <Input 
              type="number"
              min="2"
              value={totalOptions}
              onChange={(e) => setTotalOptions(e.target.value)}
              className="!bg-transparent !border-none !p-0 !text-3xl !font-black focus:!shadow-none"
            />
            <span className="text-gray-500 text-sm">个选项</span>
          </div>
        </div>

        {/* Card 3: Pick Count - Pink highlight - Full Width */}
        <div className="bg-[#1C1C1E] p-5 rounded-[2rem] border border-white/10 flex flex-col focus-within:border-[#FF5D8F] transition-colors">
            <label className="text-xs font-bold text-[#FF5D8F] uppercase mb-1">抽取结果</label>
            <div className="flex items-baseline gap-2">
              <Input 
                type="number"
                min="1"
                max={totalOptions}
                value={pickCount}
                onChange={(e) => setPickCount(e.target.value)}
                className="!bg-transparent !border-none !p-0 !text-3xl !font-black focus:!shadow-none"
              />
              <span className="text-gray-500 text-sm">个结果</span>
            </div>
        </div>

        {error && (
          <div className="bg-[#FF5D8F] text-black font-bold text-sm p-4 rounded-2xl flex items-center gap-2">
            <span>⚠</span> {error}
          </div>
        )}

        <div className="mt-4">
          <Button type="submit" className="w-full" variant="primary">
            下一步 / 继续
          </Button>
        </div>
      </form>
    </div>
  );
};
