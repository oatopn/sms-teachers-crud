'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './students.module.css';

export default function StudentsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL States
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '10', 10);
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';

  // Local States
  const [students, setStudents] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Auth Hook
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  // Fetch Data
  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const query = new URLSearchParams({ page, limit, search, status }).toString();
      const res = await fetch(`http://localhost:5000/api/students?${query}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (!res.ok) throw new Error('Failed to fetch students');
      
      const data = await res.json();
      setStudents(data.data || []); 
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [page, limit, search, status]);

  const updateQueryString = (name, value) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    if (name !== 'page') params.set('page', '1'); 
    router.push(`/students?${params.toString()}`);
  };

  const handleDelete = async (id) => {
    if (!confirm('ยืนยันการลบข้อมูลนักศึกษา?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/students/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) fetchStudents();
    } catch (err) {
      alert('ลบข้อมูลไม่สำเร็จ');
    }
  };

  if (error) return <div style={{color: 'red'}}>Error: {error}</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>ระบบจัดการข้อมูลนักศึกษา</h1>
        <Link href="/students/create" className={styles.createBtn}>
          + เพิ่มนักศึกษา
        </Link>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="ค้นหาชื่อ, รหัส, คณะ..."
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
                <th>รหัสนักศึกษา</th>
                <th>ชื่อ - นามสกุล</th>
                <th>คณะ/สาขา</th>
                <th>สถานะ</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{textAlign: 'center', padding: '20px'}}>ไม่มีข้อมูลนักศึกษา</td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.student_no}</td>
                    <td>{student.first_name} {student.last_name}</td>
                    <td>{student.faculty} ({student.major})</td>
                    <td>
                      <span className={student.status === 'active' ? styles.activeStatus : styles.inactiveStatus}>
                        {student.status}
                      </span>
                    </td>
                    <td className={styles.actions}>
                      <Link href={`/students/${student.id}`} className={styles.viewBtn}>ดูข้อมูล</Link>
                      <Link href={`/students/${student.id}/edit`} className={styles.editBtn}>แก้ไข</Link>
                      <button onClick={() => handleDelete(student.id)} className={styles.deleteBtn}>ลบ</button>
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
