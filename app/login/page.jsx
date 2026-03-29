'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './login.module.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // เมื่อกด Login ระบบจะเสก Token ปลอม และพากลับเข้าด่าน /teachers
    if (username && password) {
      localStorage.setItem('token', 'mock_se311_token_123456');
      router.push('/teachers');
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleLogin} className={styles.form}>
        <h2>ระบบจัดการการศึกษา</h2>
        <p>กรุณาลงชื่อเข้าใช้ (ใส่อะไรก็ได้)</p>
        <div>
          <label className={styles.label}>ผู้ใช้งาน</label>
          <input 
            type="text" value={username} 
            onChange={(e)=>setUsername(e.target.value)} 
            required className={styles.input} 
          />
        </div>
        <div>
          <label className={styles.label}>รหัสผ่าน</label>
          <input 
            type="password" value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            required className={styles.input} 
          />
        </div>
        <button type="submit" className={styles.btn}>เข้าสู่ระบบ</button>
      </form>
    </div>
  );
}
