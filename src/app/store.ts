import { configureStore } from '@reduxjs/toolkit';
import applicationsReducer from '../features/applications/applicationsSlice';
import { loadApplications, saveApplications } from './storage';

// 1. Läs in sparad data när appen startar.
const persisted = loadApplications();

export const store = configureStore({
  reducer: {
    applications: applicationsReducer,
  },
  // Finns sparad data används den som startvärde. Annars används initialState.
  preloadedState: persisted ? { applications: persisted } : undefined,
});

// 2. Spara varje gång ansökningarna ändras.
// store.subscribe körs efter varje meddelande som storen tar emot.
let last = store.getState().applications;
store.subscribe(() => {
  const current = store.getState().applications;
  if (current !== last) {
    // Spara bara när ansökningarna faktiskt ändrats.
    last = current;
    saveApplications(current);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;