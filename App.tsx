
import React, { useState } from 'react';
import { AppMode } from './types';
import Dashboard from './components/Dashboard';
import NavigationSimulator from './components/NavigationSimulator';
import EmergencyMode from './components/EmergencyMode';
import AiAdvisor from './components/AiAdvisor';
import Settings from './components/Settings';
import HazardsSimulator from './components/HazardsSimulator';
import FatigueSimulator from './components/FatigueSimulator';

const App: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<AppMode>(AppMode.DASHBOARD);
  const [isRiding, setIsRiding] = useState(false);

  const renderContent = () => {
    switch (currentMode) {
      case AppMode.DASHBOARD:
        return <Dashboard setIsRiding={setIsRiding} isRiding={isRiding} setMode={setCurrentMode} />;
      case AppMode.NAVIGATION:
        return <NavigationSimulator setMode={setCurrentMode} />;
      case AppMode.EMERGENCY:
        return <EmergencyMode setMode={setCurrentMode} />;
      case AppMode.ADVISOR:
        return <AiAdvisor setMode={setCurrentMode} />;
      case AppMode.SETTINGS:
        return <Settings setMode={setCurrentMode} />;
      case AppMode.HAZARDS:
        return <HazardsSimulator setMode={setCurrentMode} />;
      case AppMode.FATIGUE:
        return <FatigueSimulator setMode={setCurrentMode} />;
      default:
        return <Dashboard setIsRiding={setIsRiding} isRiding={isRiding} setMode={setCurrentMode} />;
    }
  };

  return (
    <div className="watch-face">
      {/* Dynamic Content */}
      <div className="safe-zone relative overflow-y-auto w-full h-full">
        {renderContent()}
      </div>

      {/* Global Status Indicator: Minimalist Riding Notch */}
      {isRiding && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-50">
           <span className="px-2 py-0.5 rounded-full bg-orange-500 text-[8px] font-black text-black animate-pulse uppercase tracking-widest">RIDING</span>
        </div>
      )}
      
      {/* Virtual Bezel Interaction Hint */}
      <div className="absolute inset-0 rounded-full pointer-events-none border border-white/5 opacity-50"></div>
    </div>
  );
};

export default App;
