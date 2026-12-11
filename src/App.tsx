import { useAppDispatch, useAppSelector } from './app/hooks';
import { added, statusChanged } from './features/applications/applicationsSlice';

export default function App() {
  // LÄS: hämta listan med ansökningar ur storen.
  const items = useAppSelector((state) => state.applications.items);
  // SKICKA: få tag i funktionen som skickar meddelanden.
  const dispatch = useAppDispatch();

  return (
    <main style={{ padding: 24 }}>
      <h1>Jobbsökar-tracker</h1>

      <button
        onClick={() =>
          dispatch(added({ company: 'Knowit', role: 'Junior frontendutvecklare', appliedOn: '2026-12-11', status: 'applied' }))
        }
      >
        Lägg till testansökan
      </button>

      <ul>
        {items.map((a) => (
          <li key={a.id}>
            {a.company}: {a.status}{' '}
            <button onClick={() => dispatch(statusChanged(a.id, 'interview'))}>Byt till intervju</button>
          </li>
        ))}
      </ul>
    </main>
  );
}