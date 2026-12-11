import { useMemo, useState } from 'react';
import { useAppSelector } from '../../app/hooks';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { TextField } from '../../components/ui/TextField';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { usePageHeading } from '../../hooks/usePageHeading';
import { selectApplications } from '../applications/selectors';
import { JobResultCard } from './JobResultCard';
import { useSearchJobsQuery } from './jobSearchApi';
import pageStyles from '../applications/applications.module.scss';
import styles from './jobSearch.module.scss';

export function JobSearch() {
  const heading = usePageHeading<HTMLHeadingElement>();

  const [input, setInput] = useState('');
  const query = useDebouncedValue(input.trim(), 300);
  const tooShort = query.length < 2;


  const { data, isFetching, isError, refetch } = useSearchJobsQuery(query, { skip: tooShort });

  const saved = useAppSelector(selectApplications);
  const savedUrls = useMemo(() => new Set(saved.map((a) => a.url).filter(Boolean)), [saved]);

  const hits = tooShort ? [] : (data?.hits ?? []);
  const total = data?.total?.value;

  let statusText = 'Skriv minst två tecken för att söka.';
  if (!tooShort) {
    if (isFetching) statusText = 'Söker …';
    else if (isError) statusText = '';
    else if (total !== undefined) statusText = `${total.toLocaleString('sv-SE')} träffar, visar de ${hits.length} senaste.`;
  }

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeader}>
        <h1 ref={heading} tabIndex={-1}>Sök lediga jobb</h1>
      </div>

      <div className={styles.searchBox}>
        <TextField
          id="job-search"
          label="Sök i Platsbanken"
          hint="Till exempel ”frontendutvecklare Linköping”"
          type="search"
          value={input}
          onChange={setInput}
          autoComplete="off"
        />
      </div>

      <p className={styles.status} aria-live="polite">{statusText}</p>

      {isError && !isFetching && (
        <div className={styles.error} role="alert">
          <p>Det gick inte att hämta annonser just nu. Kontrollera anslutningen och försök igen.</p>
          <Button onClick={() => refetch()}>Försök igen</Button>
        </div>
      )}

      {!tooShort && !isFetching && !isError && hits.length === 0 && data && (
        <EmptyState title="Inga träffar" text="Prova ett annat ord, en annan ort eller en bredare sökning." />
      )}

      {hits.length > 0 && (
        <ul className={styles.results} aria-busy={isFetching}>
          {hits.map((ad) => (
            <JobResultCard key={ad.id} ad={ad} alreadySaved={!!ad.webpage_url && savedUrls.has(ad.webpage_url)} />
          ))}
        </ul>
      )}

      <p className={styles.credit}>
        Annonserna kommer från Arbetsförmedlingens öppna API JobSearch (JobTech Development).
      </p>
    </div>
  );
}