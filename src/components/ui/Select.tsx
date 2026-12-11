import styles from './ui.module.scss';


interface Option<T extends string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  required?: boolean;
  hideLabel?: boolean; 
}

export function Select<T extends string>({ id, label, value, options, onChange, required, hideLabel }: SelectProps<T>) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={hideLabel ? 'visually-hidden' : styles.label}>
        {label}
        {required && <span className={styles.required} aria-hidden="true">*</span>}
      </label>
      <select id={id} className={styles.input} value={value} required={required} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}