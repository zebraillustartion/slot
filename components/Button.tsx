import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'action' | 'white';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  // Pill shape, fully rounded, fashion forward
  const baseStyles = "relative font-bold text-base tracking-wide py-4 px-8 rounded-full transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg";
  
  const variants = {
    // White pill, black text (Reference style "Go ahead!")
    primary: "bg-white text-black hover:bg-gray-100",
    
    // Transparent outline
    secondary: "bg-transparent border border-white/30 text-white hover:bg-white/10",
    
    // Hot Pink pill
    danger: "bg-[#FF5D8F] text-black hover:bg-[#ff477e]",
    
    // Acid Green (Main Action)
    action: "bg-[#D4FF00] text-black text-lg py-5 font-black hover:bg-[#c4eb00] shadow-[0_0_20px_rgba(212,255,0,0.4)]",
    
    // Electric Blue
    white: "bg-white text-black",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
