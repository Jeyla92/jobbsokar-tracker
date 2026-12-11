import { useAppSelector } from '../../app/hooks';
import { ApplicationList } from './ApplicationList';
import { selectApplications } from './selectors';
import styles from './applications.module.scss';

export function Overview() {
  const items = useAppSelector(selectApplications);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1>Mina ansökningar</h1>
      </div>
      <ApplicationList items={items} />
    </div>
  );
}