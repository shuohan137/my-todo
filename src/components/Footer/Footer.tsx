import { useT } from '../../i18n/I18nContext';
import styles from './Footer.module.css';

export default function Footer() {
  const t = useT();
  return <div className={styles.footer}>{t('footer.text')}</div>;
}
