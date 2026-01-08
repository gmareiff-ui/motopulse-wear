
import React, { useState } from 'react';
import { AppMode, UrbanHazardType } from '../types';
import { feedback } from '../utils/feedback';

interface HazardsSimulatorProps {
  setMode: (mode: AppMode) => void;
}

const HazardsSimulator: React.FC<HazardsSimulatorProps> = ({ setMode }) => {
  const [activeHazard, setActiveHazard] = useState<UrbanHazardType | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const simulateProximity = async (type: UrbanHazardType) => {
    setActiveHazard(type);
    feedback.urbanAlert(type);
    
    setIsSpeaking(true);
    let message = "";
    switch(type) {
      case 'pothole': message = "Atención: Bache reportado adelante"; break;
      case 'traffic': message = "Atención: Tránsito detenido"; break;
      case 'rain': message = "Precaución: Lluvia intensa en tu zona"; break;
      case 'checkpoint': message = "Aviso: Zona de controles policiales"; break;
    }
    
    await feedback.speak(message);
    setIsSpeaking(false);
    
    setTimeout(() => {
      setActiveHazard(null);
    }, 2000);
  };

  const getHazardIcon = (type: UrbanHazardType) => {
    switch(type) {
      case 'pothole': return 'fa-circle-dot';
      case 'traffic': return 'fa-traffic-light';
      case 'rain': return 'fa-cloud-showers-heavy';
      case 'checkpoint': return 'fa-user-shield';
      default: return 'fa-triangle-exclamation';
    }
  };

  const getHazardColor = (type: UrbanHazardType) => {
    switch(type) {
      case 'pothole': return 'text-yellow-500';
      case 'traffic': return 'text-orange-500';
      case 'rain': return 'text-blue-400';
      case 'checkpoint': return 'text-purple-400';
      default: return 'text-white';
    }
  };

  const handleBack = () => {
    feedback.click();
    setMode(AppMode.DASHBOARD);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-2 relative overflow-hidden">
      <button 
        onClick={handleBack}
        className="absolute top-2 left-1/2 -translate-x-1/2 text-gray-500 text-xs py-1 z-20"
      >
        <i className="fa-solid fa-chevron-down"></i>
      </button>

      {activeHazard ? (
        <div className="animate-in zoom-in fade-in duration-300 flex flex-col items-center z-10 px-4">
          <div className={`w-40 h-40 rounded-full border-4 border-yellow-500/50 flex items-center justify-center relative bg-black shadow-[0_0_30px_rgba(234,179,8,0.2)]`}>
             <i className={`fa-solid ${getHazardIcon(activeHazard)} text-6xl ${getHazardColor(activeHazard)} animate-pulse`}></i>
             {isSpeaking && (
               <div className="absolute -bottom-2 bg-white text-black px-3 py-1 rounded-full text-[9px] font-black flex items-center gap-1 uppercase">
                 Escuchando...
               </div>
             )}
             <div className="absolute inset-0 border-4 border-yellow-500/20 rounded-full animate-ping"></div>
          </div>
          <p className={`mt-6 font-black uppercase tracking-[0.2em] text-white text-xs text-center`}>
            {activeHazard === 'pothole' && 'CALLE ROTA'}
            {activeHazard === 'traffic' && 'TRÁNSITO DETENIDO'}
            {activeHazard === 'rain' && 'LLUVIA INTENSA'}
            {activeHazard === 'checkpoint' && 'ZONA CONTROLES'}
          </p>
        </div>
      ) : (
        <div className="space-y-4 w-full px-8 pb-10 overflow-y-auto pt-10">
          <h3 className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-1 text-center">Alertas Urbanas</h3>
          <p className="text-[8px] text-gray-500 text-center mb-4 uppercase font-bold">Simular proximidad (m)</p>
          
          <div className="grid grid-cols-2 gap-2">
             <button 
               onClick={() => simulateProximity('pothole')}
               className="p-4 bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center gap-2 active:bg-yellow-500 active:text-black transition-all"
             >
                <i className="fa-solid fa-circle-dot text-lg text-yellow-500"></i>
                <span className="text-[8px] font-black uppercase">Bache</span>
             </button>
             <button 
               onClick={() => simulateProximity('traffic')}
               className="p-4 bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center gap-2 active:bg-orange-500 active:text-black transition-all"
             >
                <i className="fa-solid fa-traffic-light text-lg text-orange-500"></i>
                <span className="text-[8px] font-black uppercase">Tránsito</span>
             </button>
             <button 
               onClick={() => simulateProximity('rain')}
               className="p-4 bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center gap-2 active:bg-blue-400 active:text-black transition-all"
             >
                <i className="fa-solid fa-cloud-showers-heavy text-lg text-blue-400"></i>
                <span className="text-[8px] font-black uppercase">Lluvia</span>
             </button>
             <button 
               onClick={() => simulateProximity('checkpoint')}
               className="p-4 bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center gap-2 active:bg-purple-400 active:text-black transition-all"
             >
                <i className="fa-solid fa-user-shield text-lg text-purple-400"></i>
                <span className="text-[8px] font-black uppercase">Control</span>
             </button>
          </div>
          
          <div className="p-3 bg-white/5 rounded-2xl border border-dashed border-white/10">
             <p className="text-[7px] text-gray-400 text-center leading-tight">Las alertas se activan automáticamente por GPS a menos de 150 metros del reporte.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default HazardsSimulator;
