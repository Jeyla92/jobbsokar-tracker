import { useNavigate } from 'react-router';
import type { ApplicationDraft } from '../types';

export type View =
  | { name: 'overview' }
  | { name: 'search' }
  | { name: 'new'; prefill?: Partial<ApplicationDraft> }
  | { name: 'edit'; id: string }
  | { name: 'detail'; id: string };

export type Navigate = (view: View) => void;

export function pathFor(view: View): string {
  switch (view.name) {
    case 'overview': return '/';
    case 'search': return '/sok';
    case 'new': return '/ny';
    case 'detail': return `/ansokan/${view.id}`;
    case 'edit': return `/ansokan/${view.id}/redigera`;
  }
}
export function useAppNavigate(): Navigate {
  const navigate = useNavigate();
  return (view) => {
    navigate(pathFor(view), { state: view.name === 'new' ? { prefill: view.prefill } : undefined });
    window.scrollTo({ top: 0 });
  };
}