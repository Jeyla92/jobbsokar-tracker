import { NavLink, Route, Routes } from 'react-router';
import { EmptyState } from './components/ui/EmptyState';
import { Overview } from './features/applications/Overview';
import styles from './App.module.scss';

function NotFound() {
  return (
    <EmptyState title="Sidan finns inte" text="Adressen leder ingenstans.">
      <NavLink to="/">Till mina ansökningar</NavLink>
    </EmptyState>
  );
}

export default function App() {
  return (
    <>
      <a href="#main" className={styles.skip}>Hoppa till innehållet</a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.brand}>Jobbsökar-tracker</span>
          <nav aria-label="Huvudmeny">
            
            <NavLink to="/" end className={styles.navButton}>
              Mina ansökningar
            </NavLink>
          </nav>
        </div>
      </header>

      <main id="main" className={styles.main}>
        
        <Routes>
          <Route path="/" element={<Overview />} />
          
          <Route path="/ny" element={<p>Här kommer formuläret.</p>} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}