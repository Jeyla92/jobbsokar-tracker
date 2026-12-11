import { useAppNavigate } from '../../app/navigation';
import { Button } from '../../components/ui/Button';
import { formatDate, todayISO } from '../../utils/date';
import type { JobAd } from './jobSearchApi';
import styles from './jobSearch.module.scss';

interface JobResultCardProps {
  ad: JobAd;
  alreadySaved: boolean;
}

export function JobResultCard({ ad, alreadySaved }: JobResultCardProps) {
  const navigate = useAppNavigate();
  const title = ad.headline ?? 'Annons utan rubrik';
  const company = ad.employer?.name ?? 'Okänd arbetsgivare';
  const place = ad.workplace_address?.municipality ?? ad.workplace_address?.region;
  const deadline = ad.application_deadline?.slice(0, 10);

  function save() {
    
    navigate({
      name: 'new',
      prefill: {
        company,
        role: title,
        location: place,
        url: ad.webpage_url,
        source: 'platsbanken',
        status: 'saved',
        appliedOn: todayISO(),
        nextStep: deadline ? 'Sista ansökningsdag' : undefined,
        nextStepDate: deadline,
      },
    });
  }

  return (
    <li className={styles.result}>
      <div>
        <h3>{title}</h3>
        <p>{company}</p>
        <p className={styles.meta}>
          {[place, deadline && `Sök senast ${formatDate(deadline)}`].filter(Boolean).join(' · ')}
          {ad.webpage_url && (
            <> · <a href={ad.webpage_url} target="_blank" rel="noreferrer">Läs annonsen<span className="visually-hidden"> {title} (öppnas i ny flik)</span></a></>
          )}
        </p>
      </div>
      {alreadySaved ? (
        <span className={styles.saved}>Sparad</span>
      ) : (
        <Button variant="primary" onClick={save}>
          Spara<span className="visually-hidden"> {title} hos {company}</span>
        </Button>
      )}
    </li>
  );
}