import { useAppSelector } from '../../app/hooks';
import { useAppNavigate } from '../../app/navigation';
import { Button } from '../../components/ui/Button';
import { formatDate, todayISO } from '../../utils/date';
import { selectTodos, type TodoKind } from './selectors';
import styles from './applications.module.scss';

const TAG: Record<TodoKind, string | null> = {
  unfinished: 'Inte klar',
  overdue: 'Försenad',
  upcoming: null,
};

export function TodoList() {
  const navigate = useAppNavigate();
  const todos = useAppSelector((state) => selectTodos(state, todayISO()));

  if (todos.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="todo-heading">
      <h2 id="todo-heading">Att göra</h2>
      <ul className={styles.todos}>
        {todos.map((t) => (
          <li key={t.application.id} className={`${styles.todo} ${styles[t.kind]}`}>
            <div>
              <p>
                {TAG[t.kind] && <span className={styles.tag}>{TAG[t.kind]}</span>}
                {t.text}
              </p>
              <p className={styles.todoMeta}>
                {t.application.company} · {t.application.role}
                {t.date && ` · ${formatDate(t.date)}`}
              </p>
            </div>
            <Button variant="ghost" onClick={() => navigate({ name: 'detail', id: t.application.id })}>
              Öppna<span className="visually-hidden"> {t.application.company}</span>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}