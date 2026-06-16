import styles from './styles.module.css';
import { RouterLink } from '../RouterLink';

export function Logo() {
  return (
    <div className={styles.logo}>
      <RouterLink className={styles.logoLink} href='/'>
        <img src="/images/android-chrome-512x512.png" alt="Logo Pomodoro" />
        <span>Projeto Pomodoro</span>
      </RouterLink>
    </div>
  );
}