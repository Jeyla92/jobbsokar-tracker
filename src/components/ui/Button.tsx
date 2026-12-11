import type { ButtonHTMLAttributes } from 'react';
import styles from './ui.module.scss';


type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = 'secondary', className = '', type = 'button', ...rest }: ButtonProps) {
  
  return <button type={type} className={`${styles.button} ${styles[variant]} ${className}`} {...rest} />;
}