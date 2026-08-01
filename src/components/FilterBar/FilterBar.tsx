import type { Filter } from '../../types/todo';
import { useT } from '../../i18n/I18nContext';
import styles from './FilterBar.module.css';

const FILTERS: Filter[] = ['all', 'active', 'completed'];

interface Props {
  current: Filter;
  onChange: (f: Filter) => void;
}

export default function FilterBar({ current, onChange }: Props) {
  const t = useT();

  return (
    <div className={styles.filters}>
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`${styles.filterBtn} ${current === f ? styles.active : ''}`}
          onClick={() => onChange(f)}
        >
          {t(`filter.${f}`)}
        </button>
      ))}
    </div>
  );
}
