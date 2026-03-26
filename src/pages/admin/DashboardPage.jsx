import { HiOutlineUsers, HiOutlineOfficeBuilding, HiOutlineKey, HiOutlineClipboardList, HiOutlineTrendingUp } from 'react-icons/hi';

export default function DashboardPage() {
  const stats = [
    { label: 'Người dùng', value: '—', icon: HiOutlineUsers, color: 'from-blue-500 to-blue-600' },
    { label: 'Khách sạn', value: '—', icon: HiOutlineOfficeBuilding, color: 'from-emerald-500 to-emerald-600' },
    { label: 'Phòng', value: '—', icon: HiOutlineKey, color: 'from-amber-500 to-amber-600' },
    { label: 'Đặt phòng', value: '—', icon: HiOutlineClipboardList, color: 'from-accent-500 to-accent-600' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900">Dashboard</h1>
        <p className="text-surface-500 mt-1">Tổng quan hệ thống quản lý khách sạn</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="card p-6 group hover:shadow-glass transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <HiOutlineTrendingUp className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-3xl font-bold text-surface-900">{stat.value}</p>
            <p className="text-sm text-surface-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-lg font-bold text-surface-900 mb-4">Hướng dẫn nhanh</h2>
          <div className="space-y-3 text-sm text-surface-600">
            <p>📋 <strong>Đặt phòng:</strong> Quản lý các đơn đặt phòng, xác nhận/check-in/check-out</p>
            <p>🏨 <strong>Khách sạn:</strong> Thêm, sửa, xóa khách sạn</p>
            <p>🚪 <strong>Phòng:</strong> Quản lý phòng vật lý cho từng khách sạn</p>
            <p>👤 <strong>Người dùng:</strong> Quản lý tài khoản, phân quyền</p>
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-bold text-surface-900 mb-4">Trạng thái hệ thống</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50">
              <span className="text-sm font-medium text-emerald-700">Backend API</span>
              <span className="badge-success">Hoạt động</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-surface-50">
              <span className="text-sm font-medium text-surface-700">Kết nối: localhost:9000</span>
              <span className="badge-info">Port 9000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
