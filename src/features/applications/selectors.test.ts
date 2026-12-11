import { describe, expect, it } from 'vitest';
import { buildTodos, countByStatus, filterApplications } from './selectors';
import type { Application } from '../../types';

const base: Omit<Application, 'id' | 'company' | 'status'> = {
  role: 'Frontendutvecklare',
  appliedOn: '2026-12-01',
  history: [],
};

const items: Application[] = [
  { ...base, id: '1', company: 'Alfa', status: 'applied', nextStep: 'Följ upp', nextStepDate: '2026-12-05' },
  { ...base, id: '2', company: 'Beta', status: 'started' },
  { ...base, id: '3', company: 'Gamma', status: 'interview', nextStep: 'Intervju', nextStepDate: '2026-12-20' },
  { ...base, id: '4', company: 'Delta', status: 'rejected', nextStep: 'Inget', nextStepDate: '2026-12-01' },
];

describe('buildTodos', () => {
  const todos = buildTodos(items, '2026-12-10');

  it('visar påbörjade ansökningar först', () => {
    expect(todos[0]).toMatchObject({ kind: 'unfinished', application: { id: '2' } });
  });

  it('markerar passerade datum som försenade', () => {
    expect(todos[1]).toMatchObject({ kind: 'overdue', application: { id: '1' } });
  });

  it('hoppar över avslutade ansökningar', () => {
    expect(todos.find((t) => t.application.id === '4')).toBeUndefined();
  });
});

describe('filterApplications', () => {
  it('filtrerar på status', () => {
    expect(filterApplications(items, 'interview', '').map((a) => a.id)).toEqual(['3']);
  });

  it('söker utan att bry sig om stora och små bokstäver', () => {
    expect(filterApplications(items, 'all', 'BETA').map((a) => a.id)).toEqual(['2']);
  });
});

describe('countByStatus', () => {
  it('räknar ansökningar per status', () => {
    expect(countByStatus(items)).toMatchObject({ applied: 1, started: 1, interview: 1, rejected: 1, offer: 0 });
  });
});