import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { todayISO } from '../../utils/date';
import { ApplicationList } from './ApplicationList';
import { exampleDataLoaded } from './applicationsSlice';
import { makeExampleData } from './exampleData';
import { selectApplications } from './selectors';
import styles from './applications.module.scss';

export function Overview() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectApplications);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1>Mina ansökningar</h1>
      </div>

      {items.length === 0 ? (
        <EmptyState title="Inga ansökningar än" text="Lägg till en ansökan du har skickat eller vill skicka.">
          <Button variant="ghost" onClick={() => dispatch(exampleDataLoaded(makeExampleData(todayISO())))}>
            Visa exempel
          </Button>
        </EmptyState>
      ) : (
        <ApplicationList items={items} />
      )}
    </div>
  );
}