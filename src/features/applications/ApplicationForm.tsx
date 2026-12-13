import { useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { useAppNavigate } from '../../app/navigation';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { Select } from '../../components/ui/Select';
import { TextField } from '../../components/ui/TextField';
import { usePageHeading } from '../../hooks/usePageHeading';
import { SOURCE_LABEL, STATUSES, STATUS_LABEL, type ApplicationDraft, type Source } from '../../types';
import { todayISO } from '../../utils/date';
import { added, updated } from './applicationsSlice';
import { selectApplicationById } from './selectors';
import { validateApplication, type FormErrors } from './validation';
import styles from './applications.module.scss';

interface ApplicationFormProps {
  editId?: string;
  prefill?: Partial<ApplicationDraft>;
}

type FormState = Required<Omit<ApplicationDraft, 'source'>> & { source: Source | '' };

const FIELD_ORDER: (keyof ApplicationDraft)[] = ['company', 'role', 'appliedOn', 'url', 'nextStep'];

function toFormState(d: Partial<ApplicationDraft> = {}): FormState {
  return {
    company: d.company ?? '', role: d.role ?? '', location: d.location ?? '', url: d.url ?? '',
    source: d.source ?? '', appliedOn: d.appliedOn ?? todayISO(), status: d.status ?? 'applied',
    cvVersion: d.cvVersion ?? '', coverLetter: d.coverLetter ?? '', nextStep: d.nextStep ?? '', nextStepDate: d.nextStepDate ?? '',
  };
}

function toDraft(f: FormState): ApplicationDraft {
  const opt = (v: string) => (v.trim() ? v.trim() : undefined);
  return {
    company: f.company.trim(), role: f.role.trim(), appliedOn: f.appliedOn, status: f.status,
    location: opt(f.location), url: opt(f.url), source: f.source || undefined, cvVersion: opt(f.cvVersion),
    coverLetter: opt(f.coverLetter), nextStep: opt(f.nextStep), nextStepDate: f.nextStepDate || undefined,
  };
}

export function ApplicationForm({ editId, prefill }: ApplicationFormProps) {
  const navigate = useAppNavigate();
  const heading = usePageHeading<HTMLHeadingElement>();
  const dispatch = useAppDispatch();
  const existing = useAppSelector((state) => (editId ? selectApplicationById(state, editId) : undefined));

  const [form, setForm] = useState<FormState>(() => toFormState(existing ?? prefill));
  const [touched, setTouched] = useState<Partial<Record<keyof ApplicationDraft, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  if (editId && !existing) {
    return (
      <EmptyState title="Ansökan finns inte" text="Den kan ha tagits bort.">
        <Button onClick={() => navigate({ name: 'overview' })}>Till översikten</Button>
      </EmptyState>
    );
  }

  const errors: FormErrors = validateApplication(toDraft(form));
  const shown = (field: keyof ApplicationDraft) => (submitted || touched[field] ? errors[field] : undefined);

  const set = <K extends keyof FormState>(key: K) => (value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));
  const blur = (field: keyof ApplicationDraft) => () => setTouched((t) => ({ ...t, [field]: true }));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const draft = toDraft(form);
    if (existing) {
      dispatch(updated({ id: existing.id, changes: draft }));
      navigate({ name: 'detail', id: existing.id });
    } else {
      dispatch(added(draft));
      navigate({ name: 'overview' });
    }
  }

  function focusField(e: MouseEvent<HTMLAnchorElement>, field: keyof ApplicationDraft) {
    e.preventDefault();
    document.getElementById(`field-${field}`)?.focus();
  }

  const errorList = FIELD_ORDER.filter((f) => errors[f]);
  const title = existing ? `Redigera ${existing.company}` : 'Lägg till ansökan';

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {submitted && errorList.length > 0 && (
          <div ref={summaryRef} tabIndex={-1} className={styles.errorSummary} role="alert">
            <h2>Rätta {errorList.length === 1 ? 'felet' : `${errorList.length} fel`} innan du sparar</h2>
            <ul>
              {errorList.map((f) => (
                <li key={f}><a href={`#field-${f}`} onClick={(e) => focusField(e, f)}>{errors[f]}</a></li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.formGrid}>
          <TextField id="field-company" label="Företag" required value={form.company} onChange={set('company')} onBlur={blur('company')} error={shown('company')} autoComplete="organization" />
          <TextField id="field-role" label="Roll" required value={form.role} onChange={set('role')} onBlur={blur('role')} error={shown('role')} />
          <TextField id="field-location" label="Ort" value={form.location} onChange={set('location')} />
          <Select
            id="field-source"
            label="Var hittade du jobbet?"
            value={form.source}
            onChange={set('source')}
            options={[{ value: '' as const, label: 'Välj' }, ...Object.entries(SOURCE_LABEL).map(([value, label]) => ({ value: value as Source, label }))]}
          />
          <div className={styles.full}>
            <TextField id="field-url" label="Länk till annonsen" type="url" inputMode="url" value={form.url} onChange={set('url')} onBlur={blur('url')} error={shown('url')} />
          </div>
          <TextField id="field-appliedOn" label="Datum" type="date" required value={form.appliedOn} onChange={set('appliedOn')} onBlur={blur('appliedOn')} error={shown('appliedOn')} />
          <Select id="field-status" label="Status" required value={form.status} onChange={set('status')} options={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))} />
          <TextField id="field-cvVersion" label="CV-version" hint="Till exempel ”CV med UX-fokus”" value={form.cvVersion} onChange={set('cvVersion')} />
          <TextField id="field-coverLetter" label="Personligt brev" hint="Vilket brev skickade du?" value={form.coverLetter} onChange={set('coverLetter')} />
          <TextField id="field-nextStep" label="Nästa steg" hint="Till exempel ”Följ upp med rekryteraren”" value={form.nextStep} onChange={set('nextStep')} onBlur={blur('nextStep')} error={shown('nextStep')} />
          <TextField id="field-nextStepDate" label="Datum för nästa steg" type="date" value={form.nextStepDate} onChange={set('nextStepDate')} />
        </div>

        <div className={styles.actions}>
          <Button type="submit" variant="primary">{existing ? 'Spara ändringar' : 'Spara ansökan'}</Button>
          <Button onClick={() => navigate(existing ? { name: 'detail', id: existing.id } : { name: 'overview' })}>Avbryt</Button>
        </div>
      </form>
    </div>
  );
}