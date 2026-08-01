import type { Filter } from '../../types/todo';
import { useT } from '../../i18n/I18nContext';
import styles from './EmptyState.module.css';

interface Props {
  filter: Filter;
}

export default function EmptyState({ filter }: Props) {
  const t = useT();

  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>📋</div>
      <p className={styles.text}>{t(`empty.${filter}`)}</p>
      {filter === 'all' && <p className={styles.hint}>{t('empty.hint')}</p>}
    </div>
  );
}
