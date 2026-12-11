import type { MouseEvent } from 'react';
import { NavLink, Route, Routes, useLocation, useParams } from 'react-router';
import { EmptyState } from './components/ui/EmptyState';
import { ApplicationDetail } from './features/applications/ApplicationDetail';
import { ApplicationForm } from './features/applications/ApplicationForm';
import { Overview } from './features/applications/Overview';
import { JobSearch } from './features/jobSearch/JobSearch';
import type { ApplicationDraft } from './types';
import styles from './App.module.scss';

function skipToMain(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  document.getElementById('main')?.focus();
}

function NotFound() {
  return (
    <EmptyState title="Sidan finns inte" text="Adressen leder inte till någon sida.">
      <NavLink to="/">Till mina ansökningar</NavLink>
    </EmptyState>
  );
}

function NewRoute() {
  const location = useLocation();
  const state = location.state as { prefill?: Partial<ApplicationDraft> } | null;
  return <ApplicationForm key={location.key} prefill={state?.prefill} />;
}


function DetailRoute() {
  const { id = '' } = useParams();
  return <ApplicationDetail id={id} />;
}

function EditRoute() {
  const { id = '' } = useParams();
  return <ApplicationForm key={id} editId={id} />;
}

export default function App() {
  return (
    <>
      <a href="#main" className={styles.skip} onClick={skipToMain}>Hoppa till innehållet</a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.brand}>Jobbsökar-tracker</span>
          <nav aria-label="Huvudmeny" className={styles.nav}>
            <NavLink to="/" end className={styles.navButton}>Mina ansökningar</NavLink>
            <NavLink to="/sok" className={styles.navButton}>Sök jobb</NavLink>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className={styles.main}>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/sok" element={<JobSearch />} />
          <Route path="/ny" element={<NewRoute />} />
          <Route path="/ansokan/:id" element={<DetailRoute />} />
          <Route path="/ansokan/:id/redigera" element={<EditRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}