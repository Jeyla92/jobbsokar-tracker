import type { ApplicationsState } from '../features/applications/applicationsSlice';

// Namnet datan sparas under. "v1" gör att vi kan byta format senare
// utan att gammal data får appen att krascha.
const KEY = 'jobbsokar-tracker:v1';

// LÄS: hämta sparad data, eller undefined om det inte finns någon.
export function loadApplications(): ApplicationsState | undefined {
  try {
    const raw = localStorage.getItem(KEY); // Texten som sparats, eller null
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as ApplicationsState; // Text blir objekt
    return Array.isArray(parsed.items) ? parsed : undefined; // Kontrollera formen
  } catch {
    // Trasig data eller blockerad lagring: starta tomt i stället för att krascha.
    return undefined;
  }
}

// SPARA: gör om datan till text och lägg den i localStorage.
export function saveApplications(state: ApplicationsState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state)); // Objekt blir text
  } catch {
    // Lagringen är full eller blockerad: appen fungerar ändå, men sparar inte.
  }
}