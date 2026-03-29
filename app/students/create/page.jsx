'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './create-student.module.css';

export default function CreateStudentPage() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    student_no: '',
    first_name: '',
    last_name: '',
    email: '',
    faculty: '',
    major: '',
    status: 'active'
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (!localStorage.getItem('token')) router.push('/login');
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.student_no) newErrors.student_no = 'กรุณาระบุรหัสนักศึกษา';
    if (!formData.first_name) newErrors.first_name = 'กรุณาระบุชื่อ';
    if (!formData.last_name) newErrors.last_name = 'กรุณาระบุนามสกุล';
    if (!formData.email) {
      newErrors.email = 'กรุณาระบุอีเมล';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setSuccessMsg('');
    setErrors({});
    
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) throw new Error('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
      
      setSuccessMsg('บันทึกข้อมูลสำเร็จ! กำลังกลับสู่หน้าหลัก...');
      setTimeout(() => {
        router.push('/students');
      }, 1500);

    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>เพิ่มข้อมูลนักศึกษา</h1>
        <Link href="/students" className={styles.backBtn}>ย้อนกลับ</Link>
      </div>

      {successMsg && <div className={styles.successMsg}>{successMsg}</div>}
      {errors.submit && <div className={styles.errorMsg}>{errors.submit}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>รหัสนักศึกษา</label>
          <input 
            type="text" name="student_no" 
            value={formData.student_no} onChange={handleChange}
            className={`${styles.input} ${errors.student_no ? styles.inputError : ''}`} 
          />
          {errors.student_no && <p className={styles.errorText}>{errors.student_no}</p>}
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>ชื่อ</label>
            <input 
              type="text" name="first_name" 
              value={formData.first_name} onChange={handleChange}
              className={`${styles.input} ${errors.first_name ? styles.inputError : ''}`} 
            />
            {errors.first_name && <p className={styles.errorText}>{errors.first_name}</p>}
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>นามสกุล</label>
            <input 
              type="text" name="last_name" 
              value={formData.last_name} onChange={handleChange}
              className={`${styles.input} ${errors.last_name ? styles.inputError : ''}`} 
            />
            {errors.last_name && <p className={styles.errorText}>{errors.last_name}</p>}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>อีเมล</label>
          <input 
            type="email" name="email" 
            value={formData.email} onChange={handleChange}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`} 
          />
          {errors.email && <p className={styles.errorText}>{errors.email}</p>}
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label}>คณะ</label>
            <input 
              type="text" name="faculty" 
              value={formData.faculty} onChange={handleChange}
              className={styles.input} 
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>สาขาวิชา</label>
            <input 
              type="text" name="major" 
              value={formData.major} onChange={handleChange}
              className={styles.input} 
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>สถานะ</label>
          <select 
            name="status" 
            value={formData.status} onChange={handleChange}
            className={styles.select}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <button 
          type="submit" 
          disabled={loading || successMsg}
          className={styles.submitBtn}
        >
          {loading && <div className={styles.spinner}></div>}
          {loading ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
        </button>
      </form>
    </div>
  );
}
