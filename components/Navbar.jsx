'use client';
import { useRouter } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
  const router = useRouter();
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className={styles.navbar}>
      <div className={styles.title}>ระบบจัดการการศึกษา</div>
      <button onClick={handleLogout} className={styles.logoutBtn}>ออกจากระบบ</button>
    </div>
  );
}
