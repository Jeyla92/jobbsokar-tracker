import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { useAppNavigate } from '../../app/navigation';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { Select } from '../../components/ui/Select';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { usePageHeading } from '../../hooks/usePageHeading';
import { SOURCE_LABEL, STATUSES, STATUS_LABEL } from '../../types';
import { formatDate } from '../../utils/date';
import { removed, statusChanged } from './applicationsSlice';
import { selectApplicationById } from './selectors';
import styles from './applications.module.scss';

export function ApplicationDetail({ id }: { id: string }) {
  const navigate = useAppNavigate();
  const heading = usePageHeading<HTMLHeadingElement>();
  const dispatch = useAppDispatch();
  const a = useAppSelector((state) => selectApplicationById(state, id));
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!a) {
    return (
      <EmptyState title="Ansökan finns inte" text="Den kan ha tagits bort.">
        <Button onClick={() => navigate({ name: 'overview' })}>Till översikten</Button>
      </EmptyState>
    );
  }

  const rows: [string, string | undefined][] = [
    ['Roll', a.role],
    ['Ort', a.location],
    ['Datum', formatDate(a.appliedOn)],
    ['Källa', a.source && SOURCE_LABEL[a.source]],
    ['CV-version', a.cvVersion],
    ['Personligt brev', a.coverLetter],
    ['Nästa steg', a.nextStep && `${a.nextStep}${a.nextStepDate ? ` (${formatDate(a.nextStepDate)})` : ''}`],
  ];

  return (
    <div className={styles.page}>
      <div>
        <Button variant="ghost" onClick={() => navigate({ name: 'overview' })}>← Till översikten</Button>
      </div>
      <div className={styles.pageHeader}>
        <h1 ref={heading} tabIndex={-1}>{a.company}</h1>
        <StatusBadge status={a.status} />
      </div>

      <dl className={styles.details}>
        {rows.filter(([, v]) => v).map(([k, v]) => (
          <div key={k} style={{ display: 'contents' }}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        {a.url && (
          <div style={{ display: 'contents' }}>
            <dt>Annons</dt>
            <dd><a href={a.url} target="_blank" rel="noreferrer">Öppna annonsen<span className="visually-hidden"> (öppnas i ny flik)</span></a></dd>
          </div>
        )}
      </dl>

      <div className={styles.statusRow}>
        <Select
          id="detail-status"
          label="Ändra status"
          value={a.status}
          options={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
          onChange={(status) => dispatch(statusChanged(a.id, status))}
        />
      </div>

      <section className={styles.section} aria-labelledby="history-heading">
        <h2 id="history-heading">Historik</h2>
        <ol className={styles.history}>
          {a.history.map((h, i) => (
            <li key={`${h.status}-${i}`}>{formatDate(h.date)} · {STATUS_LABEL[h.status]}</li>
          ))}
        </ol>
      </section>

      <div className={styles.actions}>
        <Button variant="primary" onClick={() => navigate({ name: 'edit', id: a.id })}>Redigera</Button>
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>Ta bort</Button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={`Ta bort ${a.company}?`}
        text="Ansökan och dess historik tas bort. Det går inte att ångra."
        confirmLabel="Ta bort"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          dispatch(removed(a.id));
          navigate({ name: 'overview' });
        }}
      />
    </div>
  );
}