import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import reservationApi from '../../api/reservationApi';
import { HiOutlineCalendar, HiOutlineEye } from 'react-icons/hi';
import toast from 'react-hot-toast';

const statusConfig = {
  PENDING: { label: 'Chờ xác nhận', class: 'badge-warning' },
  CONFIRMED: { label: 'Đã xác nhận', class: 'badge-primary' },
  CHECKED_IN: { label: 'Đã nhận phòng', class: 'badge-info' },
  CHECKED_OUT: { label: 'Đã trả phòng', class: 'badge-success' },
  CANCELLED: { label: 'Đã hủy', class: 'badge-danger' },
};

export default function MyReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const res = await reservationApi.getMyReservations();
      setReservations(res.data || []);
    } catch (err) {
      toast.error('Không thể tải danh sách đặt phòng');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Bạn chắc chắn muốn hủy đơn đặt phòng này?')) return;
    try {
      await reservationApi.updateReservationStatus(id, { status: 'CANCELLED' });
      toast.success('Đã hủy đơn đặt phòng');
      fetchReservations();
    } catch (err) {
      toast.error(err.message || 'Không thể hủy đơn');
    }
  };

  const formatPrice = (price) => {
    if (!price) return '0 ₫';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold text-surface-900 mb-2">Đơn đặt phòng của tôi</h1>
        <div className="w-16 h-0.5 bg-primary-500 mb-8" />

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card p-6 animate-pulse">
                <div className="h-5 bg-surface-200 rounded w-1/4 mb-3" />
                <div className="h-4 bg-surface-200 rounded w-1/3 mb-2" />
                <div className="h-4 bg-surface-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : reservations.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-surface-100 flex items-center justify-center mx-auto mb-4">
              <HiOutlineCalendar className="w-10 h-10 text-surface-300" />
            </div>
            <h3 className="text-lg font-serif font-semibold text-surface-700">Chưa có đơn đặt phòng</h3>
            <p className="text-surface-400 mt-2 font-sans">Hãy tìm kiếm và đặt phòng khách sạn</p>
            <Link to="/hotels" className="btn-primary mt-4 inline-flex font-sans">Tìm khách sạn</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {reservations.map((r) => {
              const status = statusConfig[r.status] || { label: r.status, class: 'badge' };
              return (
                <div key={r.reservationId} className="card p-6 hover:shadow-glass transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-serif font-bold text-surface-900">{r.hotelName}</h3>
                        <span className={status.class}>{status.label}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-surface-500 font-sans">
                        <span>Mã: <span className="font-mono text-surface-700">{r.reservationCode}</span></span>
                        <span>📅 {r.checkInDate} → {r.checkOutDate}</span>
                        <span>{r.nightsCount} đêm</span>
                        <span>👤 {r.adultCount} NL, {r.childCount} TE</span>
                      </div>
                      <div className="flex gap-4 mt-2 text-sm font-sans">
                        <span>Tổng: <span className="font-bold text-primary-600">{formatPrice(r.totalAmount)}</span></span>
                        <span>Đã thanh toán: <span className="font-bold text-emerald-600">{formatPrice(r.paidAmount)}</span></span>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Link to={`/reservations/${r.reservationId}`} className="btn-secondary btn-sm font-sans">
                        <HiOutlineEye className="w-4 h-4" /> Chi tiết
                      </Link>
                      {(r.status === 'PENDING' || r.status === 'CONFIRMED') && (
                        <button onClick={() => handleCancel(r.reservationId)} className="btn-danger btn-sm font-sans">
                          Hủy
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
