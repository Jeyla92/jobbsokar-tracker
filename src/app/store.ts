import { configureStore } from '@reduxjs/toolkit';
import applicationsReducer from '../features/applications/applicationsSlice';
import { jobSearchApi } from '../features/jobSearch/jobSearchApi';
import { loadApplications, saveApplications } from './storage';

const persisted = loadApplications();

export const store = configureStore({
  reducer: {
    applications: applicationsReducer,
    [jobSearchApi.reducerPath]: jobSearchApi.reducer,
  },
  preloadedState: persisted ? { applications: persisted } : undefined,
  middleware: (getDefault) => getDefault().concat(jobSearchApi.middleware),
});

let last = store.getState().applications;
store.subscribe(() => {
  const current = store.getState().applications;
  if (current !== last) {
    last = current;
    saveApplications(current);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;