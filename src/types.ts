export type Status = 'saved' | 'started' | 'applied' | 'interview' | 'offer' | 'rejected';

export type Source = 'linkedin' | 'careerSite' | 'platsbanken' | 'recruiter' | 'other';

export interface StatusChange {
  status: Status;
  date: string; // YYYY-MM-DD
}

export interface Application {
  id: string;
  company: string;
  role: string;
  location?: string;
  url?: string;
  source?: Source;
  appliedOn: string; // YYYY-MM-DD
  status: Status;
  cvVersion?: string;
  coverLetter?: string;
  nextStep?: string;
  nextStepDate?: string; // YYYY-MM-DD
  history: StatusChange[];
}

/** Det användaren fyller i. id och historik sköts av reducern. */
export type ApplicationDraft = Omit<Application, 'id' | 'history'>;

export const STATUSES: Status[] = ['saved', 'started', 'applied', 'interview', 'offer', 'rejected'];

export const STATUS_LABEL: Record<Status, string> = {
  saved: 'Sparad',
  started: 'Påbörjad',
  applied: 'Ansökt',
  interview: 'Intervju',
  offer: 'Erbjudande',
  rejected: 'Avslag',
};

export const SOURCE_LABEL: Record<Source, string> = {
  linkedin: 'LinkedIn',
  careerSite: 'Företagets karriärsida',
  platsbanken: 'Platsbanken',
  recruiter: 'Rekryterare',
  other: 'Annat',
};