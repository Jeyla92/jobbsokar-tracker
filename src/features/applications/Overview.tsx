import { useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { useAppNavigate } from '../../app/navigation';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { usePageHeading } from '../../hooks/usePageHeading';
import type { Status } from '../../types';
import { todayISO } from '../../utils/date';
import { ApplicationList } from './ApplicationList';
import { exampleDataLoaded } from './applicationsSlice';
import { makeExampleData } from './exampleData';
import { FilterBar } from './FilterBar';
import { countByStatus, filterApplications, selectApplications } from './selectors';
import { TodoList } from './TodoList';
import styles from './applications.module.scss';

export function Overview() {
  const navigate = useAppNavigate(); 
  const heading = usePageHeading<HTMLHeadingElement>(); 
  const dispatch = useAppDispatch(); 
  const items = useAppSelector(selectApplications); 

  const [status, setStatus] = useState<Status | 'all'>('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => countByStatus(items), [items]);
  const visible = useMemo(() => filterApplications(items, status, query), [items, status, query]);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 ref={heading} tabIndex={-1}>Mina ansökningar</h1>
        <Button variant="primary" onClick={() => navigate({ name: 'new' })}>Lägg till ansökan</Button>
      </div>

      {items.length === 0 ? (
        <EmptyState title="Inga ansökningar än" text="Lägg till en ansökan du har skickat eller vill skicka.">
          <Button variant="ghost" onClick={() => dispatch(exampleDataLoaded(makeExampleData(todayISO())))}>
            Visa exempel
          </Button>
        </EmptyState>
      ) : (
        <>
          <TodoList />
          <section className={styles.section} aria-labelledby="all-heading">
            <h2 id="all-heading">Alla ansökningar</h2>
            <FilterBar
              status={status}
              query={query}
              counts={counts}
              total={items.length}
              onStatusChange={setStatus}
              onQueryChange={setQuery}
            />
            <p className="visually-hidden" aria-live="polite">{visible.length} ansökningar visas</p>

            {visible.length === 0 ? (
              <EmptyState title="Inga träffar" text="Inga ansökningar matchar filtret eller sökningen.">
                <Button onClick={() => { setStatus('all'); setQuery(''); }}>Rensa filter</Button>
              </EmptyState>
            ) : (
              <ApplicationList items={visible} />
            )}
          </section>
        </>
      )}
    </div>
  );
}