import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import reservationApi from '../../api/reservationApi';
import { HiOutlineArrowLeft } from 'react-icons/hi';
import toast from 'react-hot-toast';

const statusConfig = {
  PENDING: { label: 'Chờ xác nhận', class: 'badge-warning' },
  CONFIRMED: { label: 'Đã xác nhận', class: 'badge-primary' },
  CHECKED_IN: { label: 'Đã nhận phòng', class: 'badge-info' },
  CHECKED_OUT: { label: 'Đã trả phòng', class: 'badge-success' },
  CANCELLED: { label: 'Đã hủy', class: 'badge-danger' },
};

export default function ReservationDetailPage() {
  const { reservationId } = useParams();
  const navigate = useNavigate();
  const [reservation, setReservation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservation();
  }, [reservationId]);

  const fetchReservation = async () => {
    try {
      const res = await reservationApi.getReservationById(parseInt(reservationId));
      setReservation(res.data);
    } catch (err) {
      toast.error('Không thể tải chi tiết đặt phòng');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    if (!price) return '0 ₫';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const formatDateTime = (dt) => {
    if (!dt) return '—';
    return new Date(dt).toLocaleString('vi-VN');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!reservation) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-serif font-semibold text-surface-700">Không tìm thấy đơn đặt phòng</p>
          <button onClick={() => navigate('/my-reservations')} className="btn-primary mt-4 font-sans">Quay lại</button>
        </div>
      </div>
    );
  }

  const r = reservation;
  const status = statusConfig[r.status] || { label: r.status, class: 'badge' };

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="btn-ghost mb-6 font-sans">
          <HiOutlineArrowLeft className="w-5 h-5" /> Quay lại
        </button>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-surface-900">Chi tiết đặt phòng</h1>
            <div className="w-12 h-0.5 bg-primary-500 mt-2 mb-1" />
            <p className="text-surface-500 mt-1 font-sans">Mã đơn: <span className="font-mono font-semibold text-surface-700">{r.reservationCode}</span></p>
          </div>
          <span className={`${status.class} text-base px-4 py-1.5`}>{status.label}</span>
        </div>

        <div className="space-y-6">
          {/* Hotel & Guest Info */}
          <div className="card p-6">
            <h2 className="text-lg font-serif font-bold text-surface-900 mb-4">Thông tin chung</h2>
            <div className="w-8 h-0.5 bg-primary-500 mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-sans">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-surface-500">Khách sạn</span>
                  <span className="font-medium text-surface-800">{r.hotelName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Khách</span>
                  <span className="font-medium text-surface-800">{r.guestUsername}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Số người</span>
                  <span className="font-medium text-surface-800">{r.adultCount} NL, {r.childCount} TE</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-surface-500">Check-in</span>
                  <span className="font-medium text-surface-800">{r.checkInDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Check-out</span>
                  <span className="font-medium text-surface-800">{r.checkOutDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Số đêm</span>
                  <span className="font-medium text-surface-800">{r.nightsCount}</span>
                </div>
              </div>
            </div>
            {r.specialRequests && (
              <div className="mt-4 pt-4 border-t border-surface-100">
                <p className="text-sm text-surface-500 font-sans">Yêu cầu đặc biệt</p>
                <p className="text-sm text-surface-700 mt-1 font-sans">{r.specialRequests}</p>
              </div>
            )}
          </div>

          {/* Room Items */}
          <div className="card p-6">
            <h2 className="text-lg font-serif font-bold text-surface-900 mb-4">Danh sách phòng</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-sans">
                <thead>
                  <tr className="border-b border-surface-200 text-left">
                    <th className="py-3 px-4 font-semibold text-surface-600">Phòng</th>
                    <th className="py-3 px-4 font-semibold text-surface-600">Loại phòng</th>
                    <th className="py-3 px-4 font-semibold text-surface-600">Giá/đêm</th>
                    <th className="py-3 px-4 font-semibold text-surface-600">Số đêm</th>
                    <th className="py-3 px-4 font-semibold text-surface-600">Thành tiền</th>
                    <th className="py-3 px-4 font-semibold text-surface-600">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {r.items?.map((item) => (
                    <tr key={item.reservationItemId} className="border-b border-surface-100 hover:bg-surface-50">
                      <td className="py-3 px-4 font-medium">{item.roomNumber}</td>
                      <td className="py-3 px-4 text-surface-600">{item.roomTypeName}</td>
                      <td className="py-3 px-4">{formatPrice(item.ratePerNight)}</td>
                      <td className="py-3 px-4">{item.nights}</td>
                      <td className="py-3 px-4 font-semibold text-primary-600">{formatPrice(item.amount)}</td>
                      <td className="py-3 px-4">
                        <span className={statusConfig[item.status]?.class || 'badge'}>
                          {statusConfig[item.status]?.label || item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="card p-6">
            <h2 className="text-lg font-serif font-bold text-surface-900 mb-4">Thanh toán</h2>
            <div className="w-8 h-0.5 bg-primary-500 mb-4" />
            <div className="space-y-3 text-sm max-w-sm font-sans">
              <div className="flex justify-between">
                <span className="text-surface-500">Tổng tiền phòng</span>
                <span className="font-bold text-lg text-surface-800">{formatPrice(r.totalAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-surface-500">Đã thanh toán</span>
                <span className="font-bold text-lg text-emerald-600">{formatPrice(r.paidAmount)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-surface-200">
                <span className="text-surface-700 font-semibold">Còn lại</span>
                <span className="font-bold text-lg text-red-500">{formatPrice((r.totalAmount || 0) - (r.paidAmount || 0))}</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="card p-6">
            <h2 className="text-lg font-serif font-bold text-surface-900 mb-4">Lịch sử trạng thái</h2>
            <div className="space-y-3 text-sm font-sans">
              <div className="flex gap-4">
                <span className="text-surface-500 w-28 shrink-0">Tạo đơn</span>
                <span className="text-surface-700">{formatDateTime(r.createdAt)}</span>
              </div>
              {r.confirmedAt && (
                <div className="flex gap-4">
                  <span className="text-surface-500 w-28 shrink-0">Xác nhận</span>
                  <span className="text-surface-700">{formatDateTime(r.confirmedAt)}</span>
                </div>
              )}
              {r.checkedInAt && (
                <div className="flex gap-4">
                  <span className="text-surface-500 w-28 shrink-0">Nhận phòng</span>
                  <span className="text-surface-700">{formatDateTime(r.checkedInAt)}</span>
                </div>
              )}
              {r.checkedOutAt && (
                <div className="flex gap-4">
                  <span className="text-surface-500 w-28 shrink-0">Trả phòng</span>
                  <span className="text-surface-700">{formatDateTime(r.checkedOutAt)}</span>
                </div>
              )}
              {r.cancelledAt && (
                <div className="flex gap-4">
                  <span className="text-surface-500 w-28 shrink-0">Hủy đơn</span>
                  <span className="text-red-600">{formatDateTime(r.cancelledAt)}</span>
                </div>
              )}
              {r.cancelReason && (
                <div className="flex gap-4">
                  <span className="text-surface-500 w-28 shrink-0">Lý do hủy</span>
                  <span className="text-red-600">{r.cancelReason}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
