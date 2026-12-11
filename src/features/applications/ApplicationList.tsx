import { AnimatePresence, motion } from 'motion/react';
import type { Application } from '../../types';
import { ApplicationCard } from './ApplicationCard';
import styles from './applications.module.scss';

export function ApplicationList({ items }: { items: Application[] }) {
  return (
    <ul className={styles.list}>
      <AnimatePresence initial={false}>
        {items.map((a) => (
          <motion.li
            key={a.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <ApplicationCard application={a} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}