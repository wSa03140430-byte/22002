import React from 'react';

interface RabbitProps {
  emotion?: 'neutral' | 'happy' | 'sad' | 'thinking';
  className?: string;
}

export const Rabbit: React.FC<RabbitProps> = ({ emotion = 'neutral', className = '' }) => {
  return (
    <svg 
      viewBox="0 0 200 220" 
      className={`w-32 h-32 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ears - using CSS class 'animate-ears' defined in index.html */}
      <g className="animate-ears">
        <path d="M60 90 Q40 10 30 30 T50 90" fill="#fff" stroke="#e5e7eb" strokeWidth="3" />
        <path d="M45 40 Q40 50 48 70" fill="none" stroke="#fbcfe8" strokeWidth="8" strokeLinecap="round" />
        
        <path d="M140 90 Q160 10 170 30 T150 90" fill="#fff" stroke="#e5e7eb" strokeWidth="3" />
        <path d="M155 40 Q160 50 152 70" fill="none" stroke="#fbcfe8" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Head */}
      <circle cx="100" cy="120" r="60" fill="#fff" stroke="#e5e7eb" strokeWidth="3" />

      {/* Face Expressions */}
      <g transform="translate(100, 120)">
        {/* Eyes */}
        {emotion === 'neutral' && (
          <>
            <circle cx="-25" cy="-10" r="6" fill="#374151" />
            <circle cx="25" cy="-10" r="6" fill="#374151" />
          </>
        )}
        {emotion === 'happy' && (
          <>
            <path d="M-35 -10 Q-25 -20 -15 -10" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
            <path d="M15 -10 Q25 -20 35 -10" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {emotion === 'sad' && (
          <>
            <path d="M-30 -5 L-20 -5" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
            <path d="M20 -5 L30 -5" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
            <path d="M-35 -15 L-25 -10" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
            <path d="M35 -15 L25 -10" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {emotion === 'thinking' && (
           <>
            <circle cx="-25" cy="-15" r="6" fill="#374151" />
            <circle cx="25" cy="-15" r="5" fill="#374151" />
            <path d="M15 -25 Q30 -35 40 -25" fill="none" stroke="#374151" strokeWidth="2" />
          </>
        )}

        {/* Nose */}
        <path d="M-5 5 Q0 12 5 5" fill="#f472b6" />

        {/* Mouth */}
        {emotion === 'sad' ? (
           <path d="M-10 20 Q0 15 10 20" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
        ) : (
           <path d="M-10 15 Q0 25 10 15" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
        )}

        {/* Cheeks */}
        <circle cx="-35" cy="10" r="8" fill="#fbcfe8" opacity="0.6" />
        <circle cx="35" cy="10" r="8" fill="#fbcfe8" opacity="0.6" />
      </g>

      {/* Paws */}
      <ellipse cx="60" cy="170" rx="15" ry="10" fill="#fff" stroke="#e5e7eb" strokeWidth="2" />
      <ellipse cx="140" cy="170" rx="15" ry="10" fill="#fff" stroke="#e5e7eb" strokeWidth="2" />
    </svg>
  );
};