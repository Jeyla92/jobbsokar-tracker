// createSlice bygger reglerna åt oss. nanoid skapar unika id:n.
// PayloadAction är en typ som beskriver ett meddelande (action) och dess innehåll.
import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { Application, ApplicationDraft, Status } from '../../types';
import { todayISO } from '../../utils/date';

// Formen på datan i den här delen av storen: en lista med ansökningar.
export interface ApplicationsState {
  items: Application[];
}

// Så ser datan ut när appen startar första gången: en tom lista.
export const initialState: ApplicationsState = { items: [] };

const applicationsSlice = createSlice({
  name: 'applications', // Blir början på meddelandenas namn, t.ex. 'applications/added'
  initialState,
  reducers: {
    // REGEL 1: Lägg till en ansökan
    added: {
      // Steg 2: reducern lägger in den färdiga ansökan först i listan.
      reducer(state, action: PayloadAction<Application>) {
        state.items.unshift(action.payload);
      },
      // Steg 1: prepare körs först och skapar id och första raden i historiken.
      // Id och datum skapas här, inte i reducern, för att reducern alltid ska ge
      // samma resultat för samma indata.
      prepare(draft: ApplicationDraft, date: string = todayISO()) {
        return {
          payload: { ...draft, id: nanoid(), history: [{ status: draft.status, date }] },
        };
      },
    },

    // REGEL 2: Redigera en ansökan
    updated(state, action: PayloadAction<{ id: string; changes: Partial<ApplicationDraft>; date?: string }>) {
      // Hitta ansökan med rätt id. Finns den inte, gör ingenting.
      const item = state.items.find((a) => a.id === action.payload.id);
      if (!item) return;
      // Plocka ut status för sig, och lägg alla andra ändringar i "rest".
      const { status, ...rest } = action.payload.changes;
      Object.assign(item, rest); // Kopiera in de ändrade fälten
      // Om statusen ändrades: byt den och lägg till en rad i historiken.
      if (status && status !== item.status) {
        item.status = status;
        item.history.push({ status, date: action.payload.date ?? todayISO() });
      }
    },

    // REGEL 3: Byt status
    statusChanged: {
      reducer(state, action: PayloadAction<{ id: string; status: Status; date: string }>) {
        const item = state.items.find((a) => a.id === action.payload.id);
        // Gör ingenting om ansökan saknas eller redan har den statusen.
        if (!item || item.status === action.payload.status) return;
        item.status = action.payload.status;
        item.history.push({ status: action.payload.status, date: action.payload.date });
      },
      prepare(id: string, status: Status, date: string = todayISO()) {
        return { payload: { id, status, date } };
      },
    },

    // REGEL 4: Ta bort en ansökan
    removed(state, action: PayloadAction<string>) {
      // filter skapar en ny lista med alla ansökningar utom den med det id:t.
      state.items = state.items.filter((a) => a.id !== action.payload);
    },

    // REGEL 5: Ladda exempeldata (för knappen "Visa exempel")
    exampleDataLoaded(state, action: PayloadAction<Application[]>) {
      state.items = action.payload;
    },
  },
});

// Funktioner som skapar meddelanden. Komponenterna använder dem senare,
// till exempel statusChanged('a1', 'interview').
export const { added, updated, statusChanged, removed, exampleDataLoaded } = applicationsSlice.actions;

// Reglerna själva. Storen använder dem i nästa steg.
export default applicationsSlice.reducer;