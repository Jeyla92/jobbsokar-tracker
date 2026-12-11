import type { ReactNode } from 'react';
import styles from './ui.module.scss';

interface EmptyStateProps {
  title: string;
  text: string;
  children?: ReactNode; 
}

export function EmptyState({ title, text, children }: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <h3>{title}</h3>
      <p>{text}</p>
      {children}
    </div>
  );
}