
import React, { useState } from 'react';
import { AppMode } from '../types';
import { feedback } from '../utils/feedback';

interface FatigueSimulatorProps {
  setMode: (mode: AppMode) => void;
}

const FatigueSimulator: React.FC<FatigueSimulatorProps> = ({ setMode }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [stressLevel, setStressLevel] = useState<number | null>(null);

  const startAnalysis = () => {
    setIsAnalyzing(true);
    feedback.click();
    
    // Simulate smart detection analysis
    setTimeout(async () => {
      const level = Math.floor(Math.random() * 100);
      setStressLevel(level);
      setIsAnalyzing(false);
      
      if (level > 70) {
        feedback.urbanAlert('traffic'); // Use distinct vibration pattern
        await feedback.speak("Atención: Nivel de estrés alto detectado. Baja el ritmo y respira.");
      }
    }, 2000);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <button 
        onClick={() => setMode(AppMode.DASHBOARD)}
        className="absolute top-4 text-gray-500"
      >
        <i className="fa-solid fa-chevron-down text-lg"></i>
      </button>

      {isAnalyzing ? (
        <div className="flex flex-col items-center gap-4 animate-pulse">
           <div className="w-20 h-20 rounded-full border-4 border-t-blue-500 border-blue-500/10 animate-spin"></div>
           <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Analizando Estrés...</p>
        </div>
      ) : stressLevel !== null ? (
        <div className="animate-in fade-in duration-500 w-full">
           <i className={`fa-solid ${stressLevel > 70 ? 'fa-triangle-exclamation text-red-500' : 'fa-circle-check text-green-500'} text-5xl mb-4`}></i>
           <p className="text-xs font-black uppercase tracking-widest text-white mb-1">
              {stressLevel > 70 ? 'ESTRÉS CRÍTICO' : 'NIVEL ÓPTIMO'}
           </p>
           <p className="text-3xl font-black mb-4">{stressLevel}%</p>
           <p className="text-[9px] text-gray-500 px-4 leading-tight mb-6">
              {stressLevel > 70 
                ? 'Muchos frenazos y ritmo cardíaco alto. Te recomendamos una pausa de 5 minutos.' 
                : 'Tu conducción es fluida. Sigue así.'}
           </p>
           <button 
            onClick={() => setStressLevel(null)}
            className="px-6 py-2 bg-white/10 rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10"
           >
            RE-ESCANEAR
           </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6">
           <div className="relative">
              <i className="fa-solid fa-heart-pulse text-6xl text-blue-500 animate-pulse"></i>
              <div className="absolute inset-0 border-2 border-blue-500/20 rounded-full animate-ping"></div>
           </div>
           <div>
              <p className="text-xs font-black uppercase tracking-widest text-white mb-2">Fatiga Urbana</p>
              <p className="text-[9px] text-gray-500 px-8 leading-tight">
                 Detecta estrés mental por tráfico y micro-movimientos agresivos.
              </p>
           </div>
           <button 
            onClick={startAnalysis}
            className="w-full py-4 bg-blue-600 rounded-full font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-600/20 active:scale-95 transition-all"
           >
            ESCANEAR AHORA
           </button>
        </div>
      )}
    </div>
  );
};

export default FatigueSimulator;
