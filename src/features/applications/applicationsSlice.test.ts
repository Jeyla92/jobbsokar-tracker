// describe grupperar tester, it är ett test, expect kontrollerar resultatet.
import { describe, expect, it } from 'vitest';
import reducer, { added, initialState, removed, statusChanged } from './applicationsSlice';
import type { ApplicationDraft } from '../../types';

// En påhittad ansökan som vi använder i alla tester.
const draft: ApplicationDraft = {
  company: 'Exempel AB',
  role: 'Frontendutvecklare',
  appliedOn: '2026-12-01',
  status: 'applied',
};

describe('applicationsSlice', () => {
  it('lägger till en ansökan', () => {
    // Skicka meddelandet "added" till reglerna, med start från en tom lista.
    const state = reducer(initialState, added(draft, '2026-12-01'));

    // Kontrollera: listan ska ha 1 ansökan, med ett id och en rad i historiken.
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBeTruthy();
    expect(state.items[0].history).toEqual([{ status: 'applied', date: '2026-12-01' }]);
  });

  it('byter status och sparar det i historiken', () => {
    // Förbered: lägg till en ansökan och ta reda på dess id.
    let state = reducer(initialState, added(draft, '2026-12-01'));
    const id = state.items[0].id;

    // Gör ändringen: byt status till intervju.
    state = reducer(state, statusChanged(id, 'interview', '2026-12-08'));

    // Kontrollera: statusen är ändrad, och historiken har fått en ny rad.
    expect(state.items[0].status).toBe('interview');
    expect(state.items[0].history).toHaveLength(2);
  });

  it('lägger inte till historik när statusen är densamma', () => {
    let state = reducer(initialState, added(draft, '2026-12-01'));
    const id = state.items[0].id;
    state = reducer(state, statusChanged(id, 'applied', '2026-12-02'));
    expect(state.items[0].history).toHaveLength(1);
  });

  it('tar bort en ansökan', () => {
    let state = reducer(initialState, added(draft));
    state = reducer(state, removed(state.items[0].id));
    expect(state.items).toHaveLength(0);
  });
});