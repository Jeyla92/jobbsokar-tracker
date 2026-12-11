import { TextField } from '../../components/ui/TextField';
import { STATUSES, STATUS_LABEL, type Status } from '../../types';
import styles from './applications.module.scss';

interface FilterBarProps {
  status: Status | 'all';
  query: string;
  counts: Record<Status, number>;
  total: number;
  onStatusChange: (status: Status | 'all') => void;
  onQueryChange: (query: string) => void;
}


export function FilterBar({ status, query, counts, total, onStatusChange, onQueryChange }: FilterBarProps) {
  const options: { value: Status | 'all'; label: string; count: number }[] = [
    { value: 'all', label: 'Alla', count: total },
    ...STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s], count: counts[s] })),
  ];

  return (
    <div className={styles.filters}>
      <TextField
        id="search"
        label="Sök bland dina ansökningar"
        type="search"
        placeholder="Företag, roll eller ort"
        value={query}
        onChange={onQueryChange}
      />
      <div className={styles.chips} role="group" aria-label="Filtrera på status">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            className={styles.chip}
            aria-pressed={status === o.value} 
            onClick={() => onStatusChange(o.value)}
          >
            {o.label}
            <span className={styles.count}>{o.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}