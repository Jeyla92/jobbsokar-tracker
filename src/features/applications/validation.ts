import type { ApplicationDraft } from '../../types';


export type FormErrors = Partial<Record<keyof ApplicationDraft, string>>;

export function validateApplication(d: ApplicationDraft): FormErrors {
  const errors: FormErrors = {};

  if (!d.company.trim()) errors.company = 'Skriv vilket företag det gäller.';
  if (!d.role.trim()) errors.role = 'Skriv vilken roll du söker.';
  if (!d.appliedOn) errors.appliedOn = 'Välj ett datum.';
  if (d.url && !/^https?:\/\/\S+\.\S+/.test(d.url.trim())) {
    errors.url = 'Länken ska börja med https:// eller http://.';
  }
    if (d.nextStepDate && !d.nextStep?.trim()) {
    errors.nextStep = 'Skriv vad nästa steg är, eller ta bort datumet.';
  }

  return errors;
}