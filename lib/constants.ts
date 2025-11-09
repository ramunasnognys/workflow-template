import type { Discipline, HelmetColor } from './types';

export const DISCIPLINES: { value: Discipline; label: string }[] = [
  { value: 'rigger', label: 'Rigger' },
  { value: 'flagman', label: 'Flagman' },
  { value: 'pipefitter', label: 'Pipefitter' },
  { value: 'scaffolder', label: 'Scaffolder' },
];

export const HELMET_COLORS: { value: HelmetColor; label: string; emoji: string; color: string }[] = [
  { value: 'white', label: 'Worker', emoji: '⚪', color: 'bg-gray-100 text-gray-800 border-gray-300' },
  { value: 'green', label: 'Safety Delegate', emoji: '🟢', color: 'bg-green-100 text-green-800 border-green-300' },
  { value: 'blue', label: 'Foreman', emoji: '🔵', color: 'bg-blue-100 text-blue-800 border-blue-300' },
];

export const STORAGE_KEYS = {
  PERSONNEL: 'personnel-manager-personnel',
  TEAMS: 'personnel-manager-teams',
} as const;
