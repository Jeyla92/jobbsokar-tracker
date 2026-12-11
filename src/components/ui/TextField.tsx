import type { InputHTMLAttributes } from 'react';
import styles from './ui.module.scss';


interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  id: string; 
  label: string; 
  value: string;
  onChange: (value: string) => void; 
  error?: string;
  hint?: string; 
  multiline?: boolean; 
}

export function TextField({ id, label, value, onChange, error, hint, multiline, required, ...rest }: TextFieldProps) {
  
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;

  
  const shared = {
    id,
    className: styles.input,
    value,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  };

  return (
    <div className={styles.field}>
      
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span className={styles.required} aria-hidden="true">*</span>}
      </label>
      {hint && <span id={`${id}-hint`} className={styles.hint}>{hint}</span>}
      {multiline ? (
        <textarea {...shared} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...shared} {...rest} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && <span id={`${id}-error`} className={styles.error}>{error}</span>}
    </div>
  );
}