
import React, { useState, useRef } from 'react';
import { AppMode } from '../types';
import { feedback } from '../utils/feedback';

interface EmergencyModeProps {
  setMode: (mode: AppMode) => void;
}

const EmergencyMode: React.FC<EmergencyModeProps> = ({ setMode }) => {
  const [pressing, setPressing] = useState(false);
  const [active, setActive] = useState(false);
  const timer = useRef<any>(null);

  const start = () => {
    setPressing(true);
    feedback.click();
    timer.current = setTimeout(() => {
      setPressing(false);
      setActive(true);
      feedback.sosAlarm();
    }, 2000);
  };

  const end = () => {
    clearTimeout(timer.current);
    setPressing(false);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black fade-fast">
      <button onClick={() => setMode(AppMode.DASHBOARD)} className="absolute top-10 text-gray-700">
        <i className="fa-solid fa-xmark text-2xl"></i>
      </button>

      {active ? (
        <div className="text-center animate-pulse p-10">
          <i className="fa-solid fa-tower-broadcast text-8xl text-red-500 mb-4"></i>
          <p className="text-xl font-black uppercase tracking-tighter">SOS ENVIADO</p>
          <button 
            onClick={() => setActive(false)} 
            className="mt-8 px-8 py-3 bg-white text-black font-black rounded-full text-xs"
          >
            DETENER
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            {/* Anillo de progreso visual (decorativo/simulado) */}
            <div className={`absolute -inset-4 rounded-full border-4 border-red-600/20 ${pressing ? 'animate-ping' : ''}`}></div>
            
            <button 
              onMouseDown={start} onMouseUp={end} onTouchStart={start} onTouchEnd={end}
              className={`w-56 h-56 rounded-full border-[12px] flex flex-col items-center justify-center transition-all ${
                pressing 
                ? 'bg-red-600 border-white scale-95 shadow-[0_0_60px_rgba(255,0,0,0.4)]' 
                : 'bg-red-900/10 border-red-600/50'
              }`}
            >
              <i className={`fa-solid ${pressing ? 'fa-spinner fa-spin' : 'fa-hand-holding-medical'} text-7xl text-white`}></i>
            </button>
          </div>
          <p className="text-[11px] font-black text-gray-500 uppercase tracking-[0.2em] pt-2">MANTENER 2s</p>
        </div>
      )}
    </div>
  );
};

export default EmergencyMode;
