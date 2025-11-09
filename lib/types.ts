export type Discipline = 'rigger' | 'flagman' | 'pipefitter' | 'scaffolder';
export type HelmetColor = 'white' | 'green' | 'blue';

export interface Personnel {
  id: string;
  name: string;
  phone: string;
  discipline: Discipline;
  helmetColor: HelmetColor;
  createdAt: string;
}

export interface Team {
  id: string;
  name: string;
  memberIds: string[];
  createdAt: string;
}

export interface AppState {
  personnel: Personnel[];
  teams: Team[];
}

export type AppAction =
  | { type: 'SET_PERSONNEL'; payload: Personnel[] }
  | { type: 'ADD_PERSONNEL'; payload: Personnel }
  | { type: 'UPDATE_PERSONNEL'; payload: Personnel }
  | { type: 'DELETE_PERSONNEL'; payload: string }
  | { type: 'SET_TEAMS'; payload: Team[] }
  | { type: 'ADD_TEAM'; payload: Team }
  | { type: 'UPDATE_TEAM'; payload: Team }
  | { type: 'DELETE_TEAM'; payload: string };
