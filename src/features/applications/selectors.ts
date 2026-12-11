import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { Application, Status } from '../../types';
import { isBefore } from '../../utils/date';

export const selectApplications = (state: RootState) => state.applications.items;

export const selectApplicationById = (state: RootState, id: string) =>
  state.applications.items.find((a) => a.id === id);


export type TodoKind = 'unfinished' | 'overdue' | 'upcoming';

export interface Todo {
  application: Application;
  kind: TodoKind;
  text: string;
  date?: string;
}


export function buildTodos(items: Application[], today: string): Todo[] {
  const closed: Status[] = ['offer', 'rejected']; 
  const todos: Todo[] = [];

  for (const a of items) {
    if (closed.includes(a.status)) continue;


    if (a.status === 'started') {
      todos.push({ application: a, kind: 'unfinished', text: 'Skicka in ansökan eller verifiera e-posten' });
      continue;
    }
    if (a.nextStep && a.nextStepDate) {
      todos.push({
        application: a,
        kind: isBefore(a.nextStepDate, today) ? 'overdue' : 'upcoming',
        text: a.nextStep,
        date: a.nextStepDate,
      });
    }
  }


  const rank: Record<TodoKind, number> = { unfinished: 0, overdue: 1, upcoming: 2 };
  return todos.sort(
    (x, y) => rank[x.kind] - rank[y.kind] || (x.date ?? '').localeCompare(y.date ?? ''),
  );
}


export const selectTodos = createSelector(
  [selectApplications, (_state: RootState, today: string) => today],
  buildTodos,
);

export function filterApplications(items: Application[], status: Status | 'all', query: string): Application[] {
  const q = query.trim().toLowerCase();
  return items.filter(
    (a) =>
      (status === 'all' || a.status === status) &&
      (q === '' || `${a.company} ${a.role} ${a.location ?? ''}`.toLowerCase().includes(q)),
  );
}

export function countByStatus(items: Application[]): Record<Status, number> {
  const counts: Record<Status, number> = { saved: 0, started: 0, applied: 0, interview: 0, offer: 0, rejected: 0 };
  for (const a of items) counts[a.status] += 1;
  return counts;
}