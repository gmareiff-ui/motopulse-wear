
import { GoogleGenAI, Modality } from "@google/genai";

/**
 * Utility to provide haptic and audio feedback.
 * Uses the Web Vibration API, Web Audio API, and Gemini TTS.
 */

const playTone = (freq: number, duration: number, type: OscillatorType = 'sine') => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration / 1000);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration / 1000);
  } catch (e) {
    console.warn("Audio feedback failed:", e);
  }
};

// Base64 decoding for PCM data
function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// PCM Audio Decoding logic from Gemini Guidelines
async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const feedback = {
  // Voice Navigation using Gemini TTS
  speak: async (text: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Dí con voz clara de asistente de navegación: ${text}` }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }, // Clear masculine/neutral voice
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const audioBuffer = await decodeAudioData(
          decodeBase64(base64Audio),
          outputAudioContext,
          24000,
          1,
        );
        const source = outputAudioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(outputAudioContext.destination);
        source.start();
      }
    } catch (error) {
      console.error("TTS generation failed:", error);
      playTone(1000, 200);
    }
  },

  // Navigation feedback
  left: () => {
    if ("vibrate" in navigator) navigator.vibrate([200, 100, 200]);
    playTone(880, 200);
    setTimeout(() => playTone(880, 200), 300);
  },
  right: () => {
    if ("vibrate" in navigator) navigator.vibrate(300);
    playTone(660, 300);
  },
  immediate: () => {
    if ("vibrate" in navigator) navigator.vibrate([150, 50, 150]);
    playTone(1100, 150);
    setTimeout(() => playTone(1100, 150), 200);
  },
  destination: () => {
    if ("vibrate" in navigator) navigator.vibrate(1000);
    playTone(880, 1000);
  },
  hazard: () => {
    if ("vibrate" in navigator) navigator.vibrate([100, 50, 100, 50, 100]);
    playTone(440, 100, 'square');
    setTimeout(() => playTone(440, 100, 'square'), 150);
    setTimeout(() => playTone(440, 100, 'square'), 300);
  },
  urbanAlert: (type: string) => {
    switch(type) {
      case 'pothole':
        if ("vibrate" in navigator) navigator.vibrate([50, 50, 50, 50, 200]);
        playTone(300, 400, 'square');
        break;
      case 'traffic':
        if ("vibrate" in navigator) navigator.vibrate([300, 300, 300]);
        playTone(500, 200);
        break;
      case 'rain':
        if ("vibrate" in navigator) navigator.vibrate([100, 100, 100, 100, 100]);
        playTone(700, 500);
        break;
      case 'checkpoint':
        if ("vibrate" in navigator) navigator.vibrate([500, 100, 500]);
        playTone(900, 300, 'sawtooth');
        break;
    }
  },
  // Emergency feedback
  sosCountdown: () => {
    if ("vibrate" in navigator) navigator.vibrate(50);
    playTone(1200, 50);
  },
  sosAlarm: () => {
    if ("vibrate" in navigator) navigator.vibrate([500, 200, 500, 200, 500]);
    playTone(1500, 500, 'sawtooth');
  },
  // General UI feedback
  click: () => {
    if ("vibrate" in navigator) navigator.vibrate(10);
    playTone(1000, 20);
  }
};
