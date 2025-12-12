import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-[#06b6d4] text-sm font-black uppercase tracking-wider ml-1">{label}</label>}
      <input 
        className={`w-full bg-[#111] text-white rounded-xl p-4 text-lg font-bold outline-none border-2 border-[#333] focus:border-[#ec4899] focus:shadow-[0_0_15px_rgba(236,72,153,0.3)] transition-all placeholder-[#444] ${className}`}
        {...props}
      />
    </div>
  );
};
