import { AnimatePresence, motion } from 'motion/react';
import { STATUS_LABEL, type Status } from '../../types';
import styles from './ui.module.scss';

export function StatusBadge({ status }: { status: Status }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        className={styles.badge}
        style={{ background: `var(--status-${status})` }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}  
        exit={{ opacity: 0, scale: 0.85 }}    
        transition={{ duration: 0.15 }}       
      >
        {STATUS_LABEL[status]}
      </motion.span>
    </AnimatePresence>
  );
}