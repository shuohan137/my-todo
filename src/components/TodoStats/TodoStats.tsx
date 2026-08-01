import { useT } from '../../i18n/I18nContext';
import styles from './TodoStats.module.css';

interface Props {
  remaining: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export default function TodoStats({
  remaining,
  completedCount,
  onClearCompleted,
}: Props) {
  const t = useT();

  return (
    <div className={styles.stats}>
      <span>
        {t('stats.remaining', { count: remaining })}
      </span>
      <button
        className={styles.btnClear}
        disabled={completedCount === 0}
        onClick={onClearCompleted}
      >
        {t('stats.clearCompleted')}
      </button>
    </div>
  );
}
