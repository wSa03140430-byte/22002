import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  
  const baseStyles = "font-bold rounded-2xl transition-all transform active:scale-95 focus:outline-none border-b-4";
  
  const variants = {
    primary: "bg-sky-400 hover:bg-sky-300 text-white border-sky-600",
    secondary: "bg-pink-400 hover:bg-pink-300 text-white border-pink-600",
    danger: "bg-red-400 hover:bg-red-300 text-white border-red-600",
    success: "bg-green-400 hover:bg-green-300 text-white border-green-600",
    white: "bg-white text-gray-700 border-gray-200 hover:bg-gray-50",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-6 py-3 text-lg",
    lg: "px-8 py-4 text-xl",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};