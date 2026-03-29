'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>SE311 System</div>
      <nav className={styles.nav}>
        <Link href="/students" className={`${styles.link} ${(pathname?.startsWith('/students')) ? styles.active : ''}`}>
          👥 นักศึกษา
        </Link>
        <Link href="/teachers" className={`${styles.link} ${(pathname?.startsWith('/teachers')) ? styles.active : ''}`}>
          👨‍🏫 อาจารย์
        </Link>
      </nav>
    </div>
  );
}
