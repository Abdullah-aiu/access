"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Hotel = {
  id: string;
  name: string;
  status: 'active' | 'trial' | 'expired' | 'suspended';
  subscriptionEnd: string;
  employees: number;
  rooms: number;
  revenue: number;
};

type RevenueStats = {
  totalMRR: number;
  activeSubscriptions: number;
  trialHotels: number;
  expiredHotels: number;
};

export default function SuperAdminDashboard() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [stats, setStats] = useState<RevenueStats>({
    totalMRR: 0,
    activeSubscriptions: 0,
    trialHotels: 0,
    expiredHotels: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with API calls
    const mockHotels: Hotel[] = [
      {
        id: '1',
        name: 'فندق الرياض',
        status: 'active',
        subscriptionEnd: '2026-05-15',
        employees: 25,
        rooms: 50,
        revenue: 2000,
      },
      {
        id: '2',
        name: 'فندق جدة',
        status: 'trial',
        subscriptionEnd: '2026-05-01',
        employees: 15,
        rooms: 30,
        revenue: 0,
      },
      {
        id: '3',
        name: 'فندق الدمام',
        status: 'expired',
        subscriptionEnd: '2026-04-20',
        employees: 20,
        rooms: 40,
        revenue: 1600,
      },
    ];

    const mockStats: RevenueStats = {
      totalMRR: 12500,
      activeSubscriptions: 45,
      trialHotels: 8,
      expiredHotels: 3,
    };

    setHotels(mockHotels);
    setStats(mockStats);
    setLoading(false);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600';
      case 'trial': return 'text-blue-600';
      case 'expired': return 'text-red-600';
      case 'suspended': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'نشط';
      case 'trial': return 'تجريبي';
      case 'expired': return 'منتهي';
      case 'suspended': return 'موقوف';
      default: return 'غير محدد';
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">جاري التحميل...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">لوحة تحكم Super Admin</h1>
          <p className="text-gray-600 mt-2">إدارة المنصة والفنادق المشتركة</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">إجمالي MRR</h3>
            <p className="text-3xl font-bold text-green-600">{stats.totalMRR.toLocaleString()} ريال</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">اشتراكات نشطة</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.activeSubscriptions}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">فنادق تجريبية</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats.trialHotels}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">فنادق منتهية</h3>
            <p className="text-3xl font-bold text-red-600">{stats.expiredHotels}</p>
          </div>
        </div>

        {/* Hotels Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">إدارة الفنادق المشتركة</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    اسم الفندق
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الحالة
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    انتهاء الاشتراك
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الموظفين
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الغرف
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الإيرادات
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {hotels.map((hotel) => (
                  <tr key={hotel.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {hotel.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(hotel.status)} bg-current bg-opacity-10`}>
                        {getStatusText(hotel.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(hotel.subscriptionEnd).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {hotel.employees}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {hotel.rooms}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {hotel.revenue} ريال
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-4">تعديل</button>
                      <button className="text-red-600 hover:text-red-900">إيقاف</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/super-admin/packages" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">إدارة الباقات</h3>
            <p className="text-gray-600">إنشاء وتعديل الباقات والأسعار</p>
          </Link>
          <Link href="/super-admin/support" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">الدعم الفني</h3>
            <p className="text-gray-600">مشاكل الفنادق والحلول</p>
          </Link>
          <Link href="/super-admin/analytics" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">التحليلات</h3>
            <p className="text-gray-600">نمو المنصة ومعدلات الاحتفاظ</p>
          </Link>
        </div>
      </div>
    </div>
  );
}