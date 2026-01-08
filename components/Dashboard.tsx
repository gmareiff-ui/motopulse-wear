
import React, { useState, useEffect } from 'react';
import { AppMode } from '../types';
import { feedback } from '../utils/feedback';

interface DashboardProps {
  isRiding: boolean;
  setIsRiding: (val: boolean) => void;
  setMode: (mode: AppMode) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ isRiding, setIsRiding, setMode }) => {
  const [speed, setSpeed] = useState(0);
  const [simEvent, setSimEvent] = useState<string | null>(null);

  useEffect(() => {
    let interval: any;
    if (isRiding) {
      interval = setInterval(() => {
        setSpeed(prev => {
          const next = prev + (Math.random() > 0.5 ? 1 : -1);
          return Math.max(38, Math.min(52, next));
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRiding]);

  const handleToggleRide = () => {
    feedback.click();
    setIsRiding(!isRiding);
    if (!isRiding) {
      setSpeed(45);
      feedback.speak("Ruta iniciada. Concentración.");
    }
  };

  const triggerEvent = async () => {
    const evs = ['left', 'hazard', 'stress'];
    const ev = evs[Math.floor(Math.random() * evs.length)];
    setSimEvent(ev);
    
    if (ev === 'left') { feedback.left(); await feedback.speak("Gira a la izquierda"); }
    else if (ev === 'hazard') { feedback.hazard(); await feedback.speak("Peligro cerca"); }
    else { feedback.urbanAlert('traffic'); await feedback.speak("Reduce el estrés"); }
    
    setTimeout(() => setSimEvent(null), 3000);
  };

  // VISTA DURANTE EL VIAJE (MÁXIMA LECTURA)
  if (isRiding) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-black fade-fast">
        {simEvent ? (
          <div className="flex flex-col items-center justify-center animate-pulse">
            <i className={`fa-solid text-[120px] mb-4 ${
              simEvent === 'left' ? 'fa-arrow-left text-[#FF8A00]' :
              simEvent === 'hazard' ? 'fa-triangle-exclamation text-red-500' : 'fa-heart-pulse text-blue-400'
            }`}></i>
            <span className="text-2xl font-black uppercase tracking-widest">{simEvent === 'hazard' ? 'PELIGRO' : 'GIRO'}</span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <p className="text-[120px] font-black leading-none tabular-nums tracking-tighter">{speed}</p>
            <p className="text-xl font-black text-[#FF8A00] tracking-[0.3em] -mt-2">KM/H</p>
            
            {/* Controles flotantes en la parte inferior de la esfera */}
            <div className="absolute bottom-[10%] flex gap-8">
              <button 
                onClick={triggerEvent} 
                className="w-16 h-16 btn-circle bg-white/10 text-white"
              >
                <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
              </button>
              <button 
                onClick={handleToggleRide} 
                className="w-16 h-16 btn-circle bg-[#FF8A00] text-black"
              >
                <i className="fa-solid fa-stop text-2xl"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // VISTA REPOSO (IDLE)
  return (
    <div className="w-full h-full flex flex-col items-center justify-between py-6 fade-fast">
      <div className="pt-4">
        <p className="text-5xl font-black tracking-tighter">12:45</p>
        <p className="text-[10px] font-black text-gray-600 tracking-widest">BUENOS AIRES</p>
      </div>

      <button 
        onClick={handleToggleRide}
        className="w-44 h-44 btn-circle bg-[#FF8A00] text-black shadow-[0_0_50px_rgba(255,138,0,0.2)]"
      >
        <div className="flex flex-col items-center">
          <i className="fa-solid fa-motorcycle text-5xl mb-1"></i>
          <span className="text-sm font-black tracking-widest">START</span>
        </div>
      </button>

      {/* Menú de acceso rápido curvo en la base */}
      <div className="flex gap-6 pb-4">
        <button onClick={() => setMode(AppMode.NAVIGATION)} className="text-2xl text-white/30 hover:text-white"><i className="fa-solid fa-location-arrow"></i></button>
        <button onClick={() => setMode(AppMode.HAZARDS)} className="text-2xl text-white/30 hover:text-white"><i className="fa-solid fa-triangle-exclamation"></i></button>
        <button onClick={() => setMode(AppMode.EMERGENCY)} className="text-2xl text-red-600/50 hover:text-red-500"><i className="fa-solid fa-truck-medical"></i></button>
      </div>
    </div>
  );
};

export default Dashboard;
