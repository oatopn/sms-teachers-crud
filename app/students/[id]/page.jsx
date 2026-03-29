'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import styles from './student-detail.module.css';

export default function StudentDetailPage() {
  const router = useRouter();
  const { id } = useParams();
  
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem('token')) router.push('/login');
  }, [router]);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/students/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (!res.ok) {
          if (res.status === 404) throw new Error('ไม่พบข้อมูลนักศึกษา');
          throw new Error('เกิดข้อผิดพลาดในการดึงข้อมูล');
        }
        
        const data = await res.json();
        setStudent(data.data || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchStudent();
  }, [id]);

  if (loading) return <div className={styles.spinner}></div>;
  if (error) return <div className={styles.errorMsg}>{error}</div>;
  if (!student) return <div className={styles.errorMsg}>ไม่พบข้อมูล</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>รายละเอียดนักศึกษา</h1>
        <div className={styles.actions}>
          <Link href="/students" className={styles.backBtn}>ย้อนกลับ</Link>
          <Link href={`/students/${id}/edit`} className={styles.editBtn}>แก้ไข</Link>
        </div>
      </div>

      <div className={styles.detailRow}>
        <div className={styles.label}>รหัสนักศึกษา :</div>
        <div className={styles.value}>{student.student_no}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>ชื่อ :</div>
        <div className={styles.value}>{student.first_name}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>นามสกุล :</div>
        <div className={styles.value}>{student.last_name}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>อีเมล :</div>
        <div className={styles.value}>{student.email}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>คณะ :</div>
        <div className={styles.value}>{student.faculty || '-'}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>สาขาวิชา :</div>
        <div className={styles.value}>{student.major || '-'}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>สถานะ :</div>
        <div className={styles.value}>
          <span className={student.status === 'active' ? styles.activeStatus : styles.inactiveStatus}>
            {student.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>
    </div>
  );
}
