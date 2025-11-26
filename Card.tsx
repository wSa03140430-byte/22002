import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  color?: 'white' | 'blue' | 'pink' | 'yellow';
}

export const Card: React.FC<CardProps> = ({ children, className = '', color = 'white' }) => {
  const bgColors = {
    white: 'bg-white',
    blue: 'bg-blue-50',
    pink: 'bg-pink-50',
    yellow: 'bg-yellow-50'
  };

  return (
    <div className={`${bgColors[color]} rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.05)] border-2 border-white/50 ${className}`}>
      {children}
    </div>
  );
};