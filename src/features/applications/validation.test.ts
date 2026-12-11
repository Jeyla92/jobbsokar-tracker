import { describe, expect, it } from 'vitest';
import { validateApplication } from './validation';
import type { ApplicationDraft } from '../../types';

const valid: ApplicationDraft = { company: 'Exempel AB', role: 'Utvecklare', appliedOn: '2026-12-01', status: 'applied' };

describe('validateApplication', () => {
  it('godkänner en komplett ansökan', () => {
    expect(validateApplication(valid)).toEqual({});
  });

  it('kräver företag, roll och datum', () => {
    const errors = validateApplication({ ...valid, company: ' ', role: '', appliedOn: '' });
    expect(Object.keys(errors).sort()).toEqual(['appliedOn', 'company', 'role']);
  });

  it('underkänner en länk utan http', () => {
    expect(validateApplication({ ...valid, url: 'exempel.se/jobb' }).url).toBeTruthy();
  });

  it('kräver en beskrivning när nästa steg har ett datum', () => {
    expect(validateApplication({ ...valid, nextStepDate: '2026-12-20' }).nextStep).toBeTruthy();
  });
});