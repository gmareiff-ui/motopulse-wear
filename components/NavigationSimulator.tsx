
import React, { useState } from 'react';
import { AppMode } from '../types';
import { feedback } from '../utils/feedback';

interface NavigationSimulatorProps {
  setMode: (mode: AppMode) => void;
}

const NavigationSimulator: React.FC<NavigationSimulatorProps> = ({ setMode }) => {
  const [active, setActive] = useState<string | null>(null);

  const trigger = (type: string) => {
    setActive(type);
    if (type === 'left') feedback.left();
    else if (type === 'right') feedback.right();
    else if (type === 'dest') feedback.destination();
    setTimeout(() => setActive(null), 2000);
  };

  const handleBack = () => { feedback.click(); setMode(AppMode.DASHBOARD); };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black fade-fast">
      <button onClick={handleBack} className="absolute top-10 text-gray-600 active:text-white">
        <i className="fa-solid fa-chevron-down text-2xl"></i>
      </button>

      {active ? (
        <div className="flex flex-col items-center justify-center animate-in zoom-in duration-200">
          <i className={`fa-solid text-[160px] mb-4 text-[#FF8A00] ${
            active === 'left' ? 'fa-arrow-left' : 
            active === 'right' ? 'fa-arrow-right' : 'fa-flag-checkered'
          }`}></i>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 w-full px-8 mt-4">
          <button 
            onClick={() => trigger('left')} 
            className="aspect-square bg-white/5 rounded-full flex items-center justify-center text-5xl active:bg-[#FF8A00] active:text-black transition-colors"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <button 
            onClick={() => trigger('right')} 
            className="aspect-square bg-white/5 rounded-full flex items-center justify-center text-5xl active:bg-[#FF8A00] active:text-black transition-colors"
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
          <button 
            onClick={() => trigger('dest')} 
            className="col-span-2 h-20 bg-green-500/10 border border-green-500/30 text-green-500 rounded-full flex items-center justify-center gap-3 text-lg font-black"
          >
            <i className="fa-solid fa-flag-checkered"></i> LLEGADA
          </button>
        </div>
      )}
    </div>
  );
};

export default NavigationSimulator;
