import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import reservationApi from '../../api/reservationApi';
import { HiOutlineSearch, HiOutlineEye } from 'react-icons/hi';
import toast from 'react-hot-toast';

const statusConfig = {
  PENDING: { label: 'Chờ xác nhận', class: 'badge-warning' },
  CONFIRMED: { label: 'Đã xác nhận', class: 'badge-primary' },
  CHECKED_IN: { label: 'Đã nhận phòng', class: 'badge-info' },
  CHECKED_OUT: { label: 'Đã trả phòng', class: 'badge-success' },
  CANCELLED: { label: 'Đã hủy', class: 'badge-danger' },
};

const nextAction = {
  PENDING: { status: 'CONFIRMED', label: 'Xác nhận' },
  CONFIRMED: { status: 'CHECKED_IN', label: 'Check-in' },
  CHECKED_IN: { status: 'CHECKED_OUT', label: 'Check-out' },
};

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hotelId, setHotelId] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => { fetchReservations(); }, []);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const params = {};
      if (hotelId) params.hotelId = parseInt(hotelId);
      if (statusFilter) params.status = statusFilter;
      const res = await reservationApi.getReservations(params);
      setReservations(res.data || []);
    } catch (err) { toast.error('Không thể tải danh sách đặt phòng'); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await reservationApi.updateReservationStatus(id, { status: newStatus });
      toast.success('Cập nhật trạng thái thành công');
      fetchReservations();
    } catch (err) { toast.error(err.message || 'Cập nhật thất bại'); }
  };

  const formatPrice = (p) => p ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p) : '0 ₫';

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-surface-900">Quản lý đặt phòng</h1>
        <p className="text-surface-500 text-sm">{reservations.length} đơn đặt phòng</p>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="number" className="input" placeholder="Hotel ID" value={hotelId} onChange={(e) => setHotelId(e.target.value)} />
          <select className="input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            {Object.entries(statusConfig).map(([key, val]) => (
              <option key={key} value={key}>{val.label}</option>
            ))}
          </select>
          <button onClick={fetchReservations} className="btn-primary"><HiOutlineSearch className="w-5 h-5" /> Lọc</button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-50 border-b border-surface-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Mã đơn</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Khách</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Khách sạn</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Ngày</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Tổng tiền</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Trạng thái</th>
                <th className="text-right py-3 px-4 font-semibold text-surface-600">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => <tr key={i}><td colSpan={7} className="py-4 px-4"><div className="h-5 bg-surface-200 rounded animate-pulse" /></td></tr>)
              ) : reservations.length === 0 ? (
                <tr><td colSpan={7} className="py-10 text-center text-surface-400">Không có dữ liệu</td></tr>
              ) : (
                reservations.map((r) => {
                  const st = statusConfig[r.status] || { label: r.status, class: 'badge' };
                  const action = nextAction[r.status];
                  return (
                    <tr key={r.reservationId} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                      <td className="py-3 px-4 font-mono text-xs font-medium text-surface-700">{r.reservationCode}</td>
                      <td className="py-3 px-4 text-surface-600">{r.guestUsername}</td>
                      <td className="py-3 px-4 text-surface-600">{r.hotelName}</td>
                      <td className="py-3 px-4 text-surface-600 whitespace-nowrap">{r.checkInDate} → {r.checkOutDate}</td>
                      <td className="py-3 px-4 font-semibold text-primary-600">{formatPrice(r.totalAmount)}</td>
                      <td className="py-3 px-4"><span className={st.class}>{st.label}</span></td>
                      <td className="py-3 px-4">
                        <div className="flex justify-end gap-1">
                          <Link to={`/reservations/${r.reservationId}`} className="btn-ghost btn-sm">
                            <HiOutlineEye className="w-4 h-4" />
                          </Link>
                          {action && (
                            <button onClick={() => handleStatusChange(r.reservationId, action.status)} className="btn-primary btn-sm">
                              {action.label}
                            </button>
                          )}
                          {(r.status === 'PENDING' || r.status === 'CONFIRMED') && (
                            <button onClick={() => handleStatusChange(r.reservationId, 'CANCELLED')} className="btn-danger btn-sm">
                              Hủy
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
