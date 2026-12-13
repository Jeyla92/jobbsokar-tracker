import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { Application, ApplicationDraft, Status } from '../../types';
import { todayISO } from '../../utils/date';

export interface ApplicationsState {
  items: Application[];
}

export const initialState: ApplicationsState = { items: [] };

const applicationsSlice = createSlice({
  name: 'applications', 
  initialState,
  reducers: {
    added: {
      reducer(state, action: PayloadAction<Application>) {
        state.items.unshift(action.payload);
      },
      prepare(draft: ApplicationDraft, date: string = todayISO()) {
        return {
          payload: { ...draft, id: nanoid(), history: [{ status: draft.status, date }] },
        };
      },
    },

    updated(state, action: PayloadAction<{ id: string; changes: Partial<ApplicationDraft>; date?: string }>) {
      const item = state.items.find((a) => a.id === action.payload.id);
      if (!item) return;
      const { status, ...rest } = action.payload.changes;
      Object.assign(item, rest);
      if (status && status !== item.status) {
        item.status = status;
        item.history.push({ status, date: action.payload.date ?? todayISO() });
      }
    },

    statusChanged: {
      reducer(state, action: PayloadAction<{ id: string; status: Status; date: string }>) {
        const item = state.items.find((a) => a.id === action.payload.id);
        if (!item || item.status === action.payload.status) return;
        item.status = action.payload.status;
        item.history.push({ status: action.payload.status, date: action.payload.date });
      },
      prepare(id: string, status: Status, date: string = todayISO()) {
        return { payload: { id, status, date } };
      },
    },

    removed(state, action: PayloadAction<string>) {
      state.items = state.items.filter((a) => a.id !== action.payload);
    },

    exampleDataLoaded(state, action: PayloadAction<Application[]>) {
      state.items = action.payload;
    },
  },
});

export const { added, updated, statusChanged, removed, exampleDataLoaded } = applicationsSlice.actions;

export default applicationsSlice.reducer;