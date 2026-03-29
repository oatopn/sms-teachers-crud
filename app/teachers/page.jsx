'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './teachers.module.css';

export default function TeachersPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL States
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '10', 10);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  // Local States
  const [teachers, setTeachers] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Auth Hook Simulation
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  // Fetch Data
  const fetchTeachers = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const query = new URLSearchParams({ page, limit, search, status }).toString();
      // ดึงข้อมูลอาจารย์ อิง URL http://localhost:5000/api/teachers
      const res = await fetch(`http://localhost:5000/api/teachers?${query}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (!res.ok) throw new Error('Failed to fetch teachers');
      
      const data = await res.json();
      setTeachers(data.data || []); 
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [page, limit, search, status]);

  const updateQueryString = (name, value) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    if (name !== 'page') params.set('page', '1'); 
    router.push(`/teachers?${params.toString()}`);
  };

  const handleDelete = async (id) => {
    if (!confirm('ยืนยันการลบข้อมูลอาจารย์?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/teachers/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) fetchTeachers();
    } catch (err) {
      alert('ลบข้อมูลไม่สำเร็จ');
    }
  };

  if (error) return <div style={{color: 'red'}}>Error: {error}</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>ระบบจัดการข้อมูลอาจารย์</h1>
        <Link href="/teachers/create" className={styles.createBtn}>
          + เพิ่มอาจารย์
        </Link>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="ค้นหาชื่อ, นามสกุล, หรือรหัส..."
          className={styles.searchInput}
          defaultValue={search}
          onBlur={(e) => updateQueryString('search', e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && updateQueryString('search', e.target.value)}
        />
        <select
          className={styles.statusSelect}
          value={status}
          onChange={(e) => updateQueryString('status', e.target.value)}
        >
          <option value="">ทุกสถานะ</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {loading ? (
        <div className={styles.spinner}></div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>รหัสอาจารย์</th>
                <th>ชื่อ - นามสกุล</th>
                <th>อีเมล</th>
                <th>สถานะ</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {teachers.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{textAlign: 'center', padding: '20px'}}>ไม่มีข้อมูล</td>
                </tr>
              ) : (
                teachers.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>{teacher.teacher_no}</td>
                    <td>{teacher.first_name} {teacher.last_name}</td>
                    <td>{teacher.email}</td>
                    <td>
                      <span className={teacher.status === 'active' ? styles.activeStatus : styles.inactiveStatus}>
                        {teacher.status}
                      </span>
                    </td>
                    <td className={styles.actions}>
                      <Link href={`/teachers/${teacher.id}`} className={styles.viewBtn}>ดูข้อมูล</Link>
                      <Link href={`/teachers/${teacher.id}/edit`} className={styles.editBtn}>แก้ไข</Link>
                      <button onClick={() => handleDelete(teacher.id)} className={styles.deleteBtn}>ลบ</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className={styles.pagination}>
        <button
          disabled={page <= 1 || loading}
          onClick={() => updateQueryString('page', page - 1)}
          className={styles.pageBtn}
        >
          ก่อนหน้า
        </button>
        <span>หน้า {page} จาก {totalPages}</span>
        <button
          disabled={page >= totalPages || loading}
          onClick={() => updateQueryString('page', page + 1)}
          className={styles.pageBtn}
        >
          ถัดไป
        </button>
      </div>
    </div>
  );
}
