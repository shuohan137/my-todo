import { useT, useLanguage } from '../../i18n/I18nContext';
import styles from './Header.module.css';

export default function Header() {
  const t = useT();
  const { lang, setLang } = useLanguage();

  const toggleLang = () => setLang(lang === 'zh' ? 'en' : 'zh');

  return (
    <div className={styles.header}>
      <button className={styles.langToggle} onClick={toggleLang}>
        {t('lang.switchTo')}
      </button>
      <div className={styles.icon}>✅</div>
      <h1 className={styles.title}>{t('header.title')}</h1>
      <p className={styles.subtitle}>{t('header.subtitle')}</p>
    </div>
  );
}
