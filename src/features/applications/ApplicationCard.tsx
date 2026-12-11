import { useAppDispatch } from '../../app/hooks';
import { useAppNavigate } from '../../app/navigation';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Select';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { STATUSES, STATUS_LABEL, type Application } from '../../types';
import { formatDate } from '../../utils/date';
import { statusChanged } from './applicationsSlice';
import styles from './applications.module.scss';

const statusOptions = STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }));

export function ApplicationCard({ application: a }: { application: Application }) {
  const dispatch = useAppDispatch();
  const navigate = useAppNavigate();

  return (
    <article className={styles.card} aria-labelledby={`card-${a.id}`}>
      <div className={styles.cardTop}>
        <div>
          <h3 id={`card-${a.id}`}>{a.company}</h3>
          <p>{a.role}</p>
        </div>
        <StatusBadge status={a.status} />
      </div>
      <p className={styles.meta}>
        {[a.location, `Tillagd ${formatDate(a.appliedOn)}`].filter(Boolean).join(' · ')}
      </p>
      {a.nextStep && (
        <p className={styles.next}>
          <strong>Nästa steg:</strong> {a.nextStep}
          {a.nextStepDate && ` (${formatDate(a.nextStepDate)})`}
        </p>
      )}
      <div className={styles.cardActions}>
        <Select
          id={`status-${a.id}`}
          label={`Status för ${a.company}`}
          hideLabel
          value={a.status}
          options={statusOptions}
          onChange={(status) => dispatch(statusChanged(a.id, status))}
        />
        <Button onClick={() => navigate({ name: 'detail', id: a.id })}>
          Visa<span className="visually-hidden"> {a.company}</span>
        </Button>
      </div>
    </article>
  );
}