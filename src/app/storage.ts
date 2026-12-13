import type { ApplicationsState } from '../features/applications/applicationsSlice';

const KEY = 'jobbsokar-tracker:v1';

export function loadApplications(): ApplicationsState | undefined {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as ApplicationsState; 
    return Array.isArray(parsed.items) ? parsed : undefined; 
  } catch {
    return undefined;
  }
}

export function saveApplications(state: ApplicationsState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
  }
}