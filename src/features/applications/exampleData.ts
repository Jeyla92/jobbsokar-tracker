import type { Application } from '../../types';

export function makeExampleData(today: string): Application[] {
  const shift = (days: number) => {
    const [y, m, d] = today.split('-').map(Number);
    const date = new Date(y, m - 1, d + days);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  return [
    {
      id: 'ex-1', company: 'Norrsken Digital', role: 'Junior frontendutvecklare', location: 'Linköping',
      source: 'careerSite', appliedOn: shift(-2), status: 'started', cvVersion: 'CV med UX-fokus',
      history: [{ status: 'started', date: shift(-2) }],
    },
    {
      id: 'ex-2', company: 'Blåbär Studio', role: 'UX-utvecklare', location: 'Göteborg',
      source: 'linkedin', appliedOn: shift(-9), status: 'applied', cvVersion: 'CV på svenska',
      nextStep: 'Följ upp med rekryteraren', nextStepDate: shift(-1),
      history: [{ status: 'saved', date: shift(-12) }, { status: 'applied', date: shift(-9) }],
    },
    {
      id: 'ex-3', company: 'Kvarnen Tech', role: 'Frontend Developer', location: 'Malmö',
      source: 'recruiter', appliedOn: shift(-14), status: 'interview', cvVersion: 'CV på engelska',
      nextStep: 'Intervju med teamet', nextStepDate: shift(3),
      history: [{ status: 'applied', date: shift(-14) }, { status: 'interview', date: shift(-4) }],
    },
    {
      id: 'ex-4', company: 'Lindgren & Co', role: 'Webbutvecklare', location: 'Växjö',
      source: 'platsbanken', appliedOn: shift(-1), status: 'saved',
      nextStep: 'Skriv personligt brev', nextStepDate: shift(5),
      history: [{ status: 'saved', date: shift(-1) }],
    },
    {
      id: 'ex-5', company: 'Fjäril Systems', role: 'React-utvecklare', location: 'Stockholm',
      source: 'linkedin', appliedOn: shift(-30), status: 'rejected',
      history: [{ status: 'applied', date: shift(-30) }, { status: 'rejected', date: shift(-24) }],
    },
  ];
}