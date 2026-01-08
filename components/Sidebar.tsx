
import React from 'react';
import { AppMode } from '../types';

interface SidebarProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentMode, setMode }) => {
  const menuItems = [
    { mode: AppMode.DASHBOARD, icon: 'fa-chart-pie', label: 'Dashboard' },
    { mode: AppMode.NAVIGATION, icon: 'fa-location-arrow', label: 'Navigation' },
    { mode: AppMode.ADVISOR, icon: 'fa-brain', label: 'AI Advisor' },
    { mode: AppMode.EMERGENCY, icon: 'fa-truck-medical', label: 'SOS' },
    { mode: AppMode.SETTINGS, icon: 'fa-sliders', label: 'Settings' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-64 bg-black border-r border-white/5 p-6 gap-2">
        <div className="mb-8 px-4">
          <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Main Menu</p>
        </div>
        {menuItems.map((item) => (
          <button
            key={item.mode}
            onClick={() => setMode(item.mode)}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
              currentMode === item.mode
                ? 'bg-orange-500 text-black font-bold'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-5`}></i>
            <span>{item.label}</span>
          </button>
        ))}
        <div className="mt-auto pt-6 border-t border-white/5 px-4">
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <i className="fa-solid fa-circle-check text-green-500"></i>
            <span>Watch Connected</span>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-t border-white/10 flex justify-around items-center p-3 z-50">
        {menuItems.map((item) => (
          <button
            key={item.mode}
            onClick={() => setMode(item.mode)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              currentMode === item.mode ? 'text-orange-500' : 'text-gray-500'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg`}></i>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
