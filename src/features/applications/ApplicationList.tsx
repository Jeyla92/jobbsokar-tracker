import type { Application } from '../../types';
import { ApplicationCard } from './ApplicationCard';
import styles from './applications.module.scss';

export function ApplicationList({ items }: { items: Application[] }) {
  return (
    <ul className={styles.list}>
      {items.map((a) => (
       
        <li key={a.id}>
          <ApplicationCard application={a} />
        </li>
      ))}
    </ul>
  );
}