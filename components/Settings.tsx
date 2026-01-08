
import React from 'react';
import { AppMode } from '../types';

interface SettingsProps {
  setMode: (mode: AppMode) => void;
}

const Settings: React.FC<SettingsProps> = ({ setMode }) => {
  return (
    <div className="w-full h-full flex flex-col items-center py-10 px-8 space-y-6 overflow-y-auto">
      <button 
        onClick={() => setMode(AppMode.DASHBOARD)}
        className="absolute top-4 text-gray-500"
      >
        <i className="fa-solid fa-chevron-down"></i>
      </button>

      <h3 className="text-xs font-black text-gray-400 tracking-widest uppercase mb-2">SETTINGS</h3>

      <div className="w-full space-y-4">
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-3xl border border-white/10">
          <span className="text-[10px] font-bold">AUTO-START</span>
          <div className="w-8 h-4 bg-orange-500 rounded-full relative">
            <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-white/5 rounded-3xl border border-white/10 opacity-50">
          <span className="text-[10px] font-bold">HAPTICS</span>
          <div className="w-8 h-4 bg-gray-700 rounded-full relative">
            <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-white/5 rounded-3xl border border-white/10">
           <span className="text-[10px] font-bold">UNITS</span>
           <span className="text-[10px] text-orange-500 font-black">KM/H</span>
        </div>
      </div>

      <div className="pt-4 pb-12 w-full">
         <button className="w-full py-3 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 text-[10px] font-black tracking-widest">
            LOG OUT
         </button>
         <p className="text-[8px] text-gray-600 font-bold mt-4 uppercase tracking-[0.2em]">v1.0.4-beta</p>
      </div>
    </div>
  );
};

export default Settings;
