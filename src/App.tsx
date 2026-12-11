import { useState } from 'react';
import { useAppDispatch } from './app/hooks';
import { Button } from './components/ui/Button';
import { Select } from './components/ui/Select';
import { TextField } from './components/ui/TextField';
import { added } from './features/applications/applicationsSlice';
import { Overview } from './features/applications/Overview';
import { STATUSES, STATUS_LABEL, type Status } from './types';
import { todayISO } from './utils/date';

export default function App() {
  const dispatch = useAppDispatch();
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState<Status>('applied');

  function addApplication() {
    if (company.trim() === '') return;
    dispatch(added({ company, role: 'Frontendutvecklare', location: 'Linköping', appliedOn: todayISO(), status }));
    setCompany('');
  }

  return (
    <main style={{ padding: 24, display: 'grid', gap: 32, maxWidth: 1120, margin: '0 auto' }}>
      <section style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
        <TextField id="company" label="Företag" value={company} onChange={setCompany} />
        <Select id="status" label="Status" value={status} onChange={setStatus} options={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))} />
        <div>
          <Button variant="primary" onClick={addApplication}>Lägg till</Button>
        </div>
      </section>

      <Overview />
    </main>
  );
}