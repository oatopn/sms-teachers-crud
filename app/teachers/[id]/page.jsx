'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import styles from './teacher-detail.module.css';

export default function TeacherDetailPage() {
  const router = useRouter();
  const { id } = useParams();
  
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem('token')) router.push('/login');
  }, [router]);

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/teachers/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (!res.ok) {
          if (res.status === 404) throw new Error('ไม่พบข้อมูลอาจารย์');
          throw new Error('เกิดข้อผิดพลาดในการดึงข้อมูล');
        }
        
        const data = await res.json();
        setTeacher(data.data || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTeacher();
  }, [id]);

  if (loading) return <div className={styles.spinner}></div>;
  if (error) return <div className={styles.errorMsg}>{error}</div>;
  if (!teacher) return <div className={styles.errorMsg}>ไม่พบข้อมูล</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>รายละเอียดอาจารย์</h1>
        <div className={styles.actions}>
          <Link href="/teachers" className={styles.backBtn}>ย้อนกลับ</Link>
          <Link href={`/teachers/${id}/edit`} className={styles.editBtn}>แก้ไข</Link>
        </div>
      </div>

      <div className={styles.detailRow}>
        <div className={styles.label}>รหัสอาจารย์ :</div>
        <div className={styles.value}>{teacher.teacher_no}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>ชื่อ :</div>
        <div className={styles.value}>{teacher.first_name}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>นามสกุล :</div>
        <div className={styles.value}>{teacher.last_name}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>อีเมล :</div>
        <div className={styles.value}>{teacher.email}</div>
      </div>
      <div className={styles.detailRow}>
        <div className={styles.label}>สถานะ :</div>
        <div className={styles.value}>
          <span className={teacher.status === 'active' ? styles.activeStatus : styles.inactiveStatus}>
            {teacher.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>
    </div>
  );
}
