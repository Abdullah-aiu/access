"use client";

import { useEffect, useState } from 'react';
import { fetchUsers } from '../../lib/api';

type User = {
  _id: string;
  email: string;
  name?: string;
  role: string;
  tenantId: string;
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    } else {
      setError('يرجى تسجيل الدخول أولاً');
    }
  }, []);

  useEffect(() => {
    if (!token) return;

    async function loadUsers() {
      try {
        if (!token) return;
        const data = await fetchUsers(token);
        setUsers(data);
      } catch (err) {
        setError('فشل في تحميل المستخدمين');
      }
    }

    loadUsers();
  }, [token]);

  if (error) {
    return (
      <main style={{ padding: '2rem' }}>
        <h1>المستخدمون</h1>
        <p>{error}</p>
      </main>
    );
  }

  if (!users) {
    return (
      <main style={{ padding: '2rem' }}>
        <h1>المستخدمون</h1>
        <p>جاري التحميل...</p>
      </main>
    );
  }

  return (
    <main style={{ padding: '2rem' }}>
      <h1>المستخدمون</h1>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {users.map((user) => (
          <div key={user._id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
            <h3>{user.name || user.email}</h3>
            <p>البريد: {user.email}</p>
            <p>الدور: {user.role}</p>
            <p>الفندق: {user.tenantId}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
