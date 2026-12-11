import { useState } from 'react';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { Button } from './components/ui/Button';
import { Select } from './components/ui/Select';
import { StatusBadge } from './components/ui/StatusBadge';
import { TextField } from './components/ui/TextField';
import { added, statusChanged } from './features/applications/applicationsSlice';
import { STATUSES, STATUS_LABEL, type Status } from './types';

export default function App() {
  const items = useAppSelector((state) => state.applications.items);
  const dispatch = useAppDispatch();

  const [company, setCompany] = useState('');
  const [status, setStatus] = useState<Status>('applied');

  const error = company.trim() === '' ? 'Skriv vilket företag det gäller.' : undefined;

  function addApplication() {
    if (error) return; 
    dispatch(added({ company, role: 'Frontendutvecklare', appliedOn: '2026-12-11', status }));
    setCompany('');
  }

  return (
    <main style={{ padding: 24, display: 'grid', gap: 16, maxWidth: 480 }}>
      <h1>Jobbsökar-tracker</h1>

      <TextField id="company" label="Företag" required value={company} onChange={setCompany} error={error} hint="Till exempel Knowit" />
      <Select
        id="status"
        label="Status"
        value={status}
        onChange={setStatus}
        options={STATUSES.map((s) => ({ value: s, label: STATUS_LABEL[s] }))}
      />

      <div>
        <Button variant="primary" onClick={addApplication}>Lägg till</Button>
      </div>

      <ul style={{ display: 'grid', gap: 8, padding: 0, listStyle: 'none' }}>
        {items.map((a) => (
          <li key={a.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <strong>{a.company}</strong>
            <StatusBadge status={a.status} />
            {a.status !== 'interview' && (
              <Button onClick={() => dispatch(statusChanged(a.id, 'interview'))}>Byt till intervju</Button>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}