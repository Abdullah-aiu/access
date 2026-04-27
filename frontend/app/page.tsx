import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>منصة Access - إدارة الفنادق</h1>
      <p>منصة SaaS شاملة لإدارة الفنادق والحجوزات</p>
      <section>
        <h2>الوصول السريع</h2>
        <ul>
          <li>
            <Link href="/login">تسجيل الدخول</Link>
          </li>
          <li>
            <Link href="/dashboard">لوحة التحكم</Link>
          </li>
          <li>
            <Link href="/rooms">إدارة الغرف</Link>
          </li>
          <li>
            <Link href="/bookings">الحجوزات</Link>
          </li>
          <li>
            <Link href="/super-admin">Super Admin</Link>
          </li>
          <li>
            <Link href="/users">المستخدمون</Link>
          </li>
          <li>
            <Link href="/upload">رفع الملفات</Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
