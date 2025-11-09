'use client';

import React, { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, AppAction, Personnel, Team } from '@/lib/types';
import { getPersonnel, getTeams, savePersonnel, saveTeams } from '@/lib/localStorage';

const initialState: AppState = {
  personnel: [],
  teams: [],
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | undefined>(undefined);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_PERSONNEL':
      return { ...state, personnel: action.payload };

    case 'ADD_PERSONNEL':
      const newPersonnel = [...state.personnel, action.payload];
      savePersonnel(newPersonnel);
      return { ...state, personnel: newPersonnel };

    case 'UPDATE_PERSONNEL':
      const updatedPersonnel = state.personnel.map(p =>
        p.id === action.payload.id ? action.payload : p
      );
      savePersonnel(updatedPersonnel);
      return { ...state, personnel: updatedPersonnel };

    case 'DELETE_PERSONNEL':
      const filteredPersonnel = state.personnel.filter(p => p.id !== action.payload);
      savePersonnel(filteredPersonnel);

      // Remove deleted personnel from teams
      const updatedTeamsAfterDelete = state.teams.map(team => ({
        ...team,
        memberIds: team.memberIds.filter(id => id !== action.payload),
      }));
      saveTeams(updatedTeamsAfterDelete);

      return {
        ...state,
        personnel: filteredPersonnel,
        teams: updatedTeamsAfterDelete,
      };

    case 'SET_TEAMS':
      return { ...state, teams: action.payload };

    case 'ADD_TEAM':
      const newTeams = [...state.teams, action.payload];
      saveTeams(newTeams);
      return { ...state, teams: newTeams };

    case 'UPDATE_TEAM':
      const updatedTeams = state.teams.map(t =>
        t.id === action.payload.id ? action.payload : t
      );
      saveTeams(updatedTeams);
      return { ...state, teams: updatedTeams };

    case 'DELETE_TEAM':
      const filteredTeams = state.teams.filter(t => t.id !== action.payload);
      saveTeams(filteredTeams);
      return { ...state, teams: filteredTeams };

    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const personnel = getPersonnel();
    const teams = getTeams();
    dispatch({ type: 'SET_PERSONNEL', payload: personnel });
    dispatch({ type: 'SET_TEAMS', payload: teams });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
