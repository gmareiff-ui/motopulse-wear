
export interface TripData {
  id: string;
  date: string;
  distance: number;
  duration: string;
  avgSpeed: number;
  fatigueScore: number;
  hazards: number;
}

export enum AppMode {
  DASHBOARD = 'dashboard',
  NAVIGATION = 'navigation',
  EMERGENCY = 'emergency',
  ADVISOR = 'advisor',
  SETTINGS = 'settings',
  HAZARDS = 'hazards',
  FATIGUE = 'fatigue'
}

export interface HapticPattern {
  name: string;
  description: string;
  icon: string;
  pattern: number[]; // Duration of pulses in ms
}

export interface RouteReport {
  summary: string;
  safetyTips: string[];
  recommendedPops: string[];
}

export type UrbanHazardType = 'pothole' | 'traffic' | 'rain' | 'checkpoint';
