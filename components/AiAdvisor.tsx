
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { AppMode } from '../types';

interface AiAdvisorProps {
  setMode: (mode: AppMode) => void;
}

const AiAdvisor: React.FC<AiAdvisorProps> = ({ setMode }) => {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<any | null>(null);
  const [dest, setDest] = useState("");

  const getReport = async () => {
    if (!dest) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Biker safety summary for route to ${dest}. Max 3 short bullet points.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              tips: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["summary", "tips"]
          }
        }
      });
      setReport(JSON.parse(response.text));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-start py-10 px-6 h-full overflow-y-auto">
      <button 
        onClick={() => setMode(AppMode.DASHBOARD)}
        className="absolute top-4 text-gray-500"
      >
        <i className="fa-solid fa-chevron-down"></i>
      </button>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <i className="fa-solid fa-brain text-4xl text-purple-500 animate-pulse"></i>
          <p className="text-xs font-black tracking-widest animate-bounce">ANALYZING...</p>
        </div>
      ) : report ? (
        <div className="text-left w-full space-y-4 animate-in fade-in duration-500 pb-12">
          <p className="text-xs text-purple-400 font-black uppercase tracking-widest text-center">AI REPORT</p>
          <p className="text-sm font-bold leading-tight border-b border-white/5 pb-2">{report.summary}</p>
          <ul className="space-y-3">
            {report.tips.map((t: string, i: number) => (
              <li key={i} className="flex gap-2 text-xs text-gray-400">
                <i className="fa-solid fa-shield-halved text-purple-500 mt-0.5"></i>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <button 
            onClick={() => setReport(null)}
            className="w-full py-2 rounded-full bg-white/5 text-[10px] font-bold border border-white/10"
          >
            NEW DESTINATION
          </button>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center gap-4 mt-4">
          <i className="fa-solid fa-robot text-4xl text-purple-500"></i>
          <input 
            type="text" 
            placeholder="Destination..."
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-center text-xs font-bold"
          />
          <button 
            onClick={getReport}
            className="w-full py-4 bg-purple-600 rounded-full font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-600/20"
          >
            GO
          </button>
        </div>
      )}
    </div>
  );
};

export default AiAdvisor;
