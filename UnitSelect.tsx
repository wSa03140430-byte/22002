import React from 'react';
import { Button } from './Button';

interface UnitSelectProps {
  selectedUnits: number[];
  onToggleUnit: (unit: number) => void;
}

export const UnitSelect: React.FC<UnitSelectProps> = ({ selectedUnits, onToggleUnit }) => {
  const units = [1, 2, 3];

  return (
    <div className="flex gap-4 justify-center my-6">
      {units.map((u) => {
        const isSelected = selectedUnits.includes(u);
        return (
          <div 
            key={u}
            onClick={() => onToggleUnit(u)}
            className={`
              cursor-pointer w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 transition-all wiggle
              ${isSelected 
                ? 'bg-yellow-300 border-yellow-500 shadow-[0_4px_0_#d97706] -translate-y-2' 
                : 'bg-gray-100 border-gray-300 text-gray-400'}
            `}
          >
            <span className="text-sm font-bold uppercase">单元</span>
            <span className="text-4xl font-black">{u}</span>
          </div>
        );
      })}
    </div>
  );
};