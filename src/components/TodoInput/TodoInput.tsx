import { useState, type KeyboardEvent } from 'react';
import type { Priority } from '../../types/todo';
import { useT } from '../../i18n/I18nContext';
import styles from './TodoInput.module.css';

interface Props {
  onAdd: (text: string, priority: Priority, dueDate: string) => void;
}

const PRIORITIES: Priority[] = ['urgent', 'high', 'medium', 'low'];

export default function TodoInput({ onAdd }: Props) {
  const t = useT();
  const [value, setValue] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');

  const handleAdd = () => {
    const text = value.trim();
    if (!text) return;
    onAdd(text, priority, dueDate);
    setValue('');
    setPriority('medium');
    setDueDate('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className={styles.inputGroup}>
      <div className={styles.textRow}>
        <input
          type="text"
          className={styles.input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t('input.placeholder')}
          maxLength={200}
          autoComplete="off"
        />
        <button className={styles.btnAdd} onClick={handleAdd}>
          {t('input.addButton')}
        </button>
      </div>

      <div className={styles.priorityRow}>
        <span className={styles.label}>{t('input.priorityLabel')}</span>
        {PRIORITIES.map((p) => (
          <button
            key={p}
            className={`${styles.priorityBtn} ${priority === p ? styles.active : ''} ${styles[p]}`}
            onClick={() => setPriority(p)}
          >
            {t(`priority.${p}`)}
          </button>
        ))}
      </div>

      <div className={styles.dateRow}>
        <label className={styles.label}>{t('input.dueDateLabel')}</label>
        <input
          type="date"
          className={styles.dateInput}
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
    </div>
  );
}
