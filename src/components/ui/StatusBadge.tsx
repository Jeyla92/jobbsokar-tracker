import { STATUS_LABEL, type Status } from '../../types';
import styles from './ui.module.scss';

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={styles.badge}
      style={{ background: `var(--status-${status})` }}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}