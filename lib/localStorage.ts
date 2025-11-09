import type { Personnel, Team } from './types';
import { STORAGE_KEYS } from './constants';

// Check if localStorage is available
const isLocalStorageAvailable = (): boolean => {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
};

// Personnel CRUD
export const getPersonnel = (): Personnel[] => {
  if (!isLocalStorageAvailable()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PERSONNEL);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading personnel:', error);
    return [];
  }
};

export const savePersonnel = (personnel: Personnel[]): void => {
  if (!isLocalStorageAvailable()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.PERSONNEL, JSON.stringify(personnel));
  } catch (error) {
    console.error('Error saving personnel:', error);
  }
};

export const addPersonnel = (person: Personnel): Personnel[] => {
  const personnel = getPersonnel();
  const updated = [...personnel, person];
  savePersonnel(updated);
  return updated;
};

export const updatePersonnel = (person: Personnel): Personnel[] => {
  const personnel = getPersonnel();
  const updated = personnel.map(p => p.id === person.id ? person : p);
  savePersonnel(updated);
  return updated;
};

export const deletePersonnel = (id: string): Personnel[] => {
  const personnel = getPersonnel();
  const updated = personnel.filter(p => p.id !== id);
  savePersonnel(updated);

  // Also remove from teams
  const teams = getTeams();
  const updatedTeams = teams.map(team => ({
    ...team,
    memberIds: team.memberIds.filter(memberId => memberId !== id),
  }));
  saveTeams(updatedTeams);

  return updated;
};

// Team CRUD
export const getTeams = (): Team[] => {
  if (!isLocalStorageAvailable()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TEAMS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading teams:', error);
    return [];
  }
};

export const saveTeams = (teams: Team[]): void => {
  if (!isLocalStorageAvailable()) return;
  try {
    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
  } catch (error) {
    console.error('Error saving teams:', error);
  }
};

export const addTeam = (team: Team): Team[] => {
  const teams = getTeams();
  const updated = [...teams, team];
  saveTeams(updated);
  return updated;
};

export const updateTeam = (team: Team): Team[] => {
  const teams = getTeams();
  const updated = teams.map(t => t.id === team.id ? team : t);
  saveTeams(updated);
  return updated;
};

export const deleteTeam = (id: string): Team[] => {
  const teams = getTeams();
  const updated = teams.filter(t => t.id !== id);
  saveTeams(updated);
  return updated;
};
