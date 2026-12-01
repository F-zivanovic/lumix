import Link from 'next/link';
import { SiteShell } from './_views/SiteShell';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <SiteShell locale="en">
      <section className={styles.wrap}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>The page you are looking for does not exist or has been moved.</p>
        <Link href="/" className={styles.link}>
          Back to home
        </Link>
      </section>
    </SiteShell>
  );
}
