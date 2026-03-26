import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import hotelApi from '../../api/hotelApi';
import reservationApi from '../../api/reservationApi';
import { HiOutlineCalendar, HiOutlineUsers, HiOutlineCheck } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function BookingPage() {
  const { hotelId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [availableRooms, setAvailableRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    hotelId: parseInt(hotelId),
    checkInDate: searchParams.get('checkIn') || '',
    checkOutDate: searchParams.get('checkOut') || '',
    adultCount: 2,
    childCount: 0,
    specialRequests: '',
    rooms: [],
  });

  useEffect(() => {
    fetchHotel();
  }, [hotelId]);

  useEffect(() => {
    if (form.checkInDate && form.checkOutDate) {
      fetchAvailableRooms();
    }
  }, [form.checkInDate, form.checkOutDate]);

  const fetchHotel = async () => {
    try {
      const res = await hotelApi.getHotelById(parseInt(hotelId));
      setHotel(res.data);
    } catch (err) {
      toast.error('Không thể tải thông tin khách sạn');
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableRooms = async () => {
    try {
      const res = await reservationApi.checkAvailability({
        hotelId: parseInt(hotelId),
        checkInDate: form.checkInDate,
        checkOutDate: form.checkOutDate,
      });
      setAvailableRooms(res.data || []);
    } catch (err) {
      toast.error('Không thể kiểm tra phòng trống');
    }
  };

  const toggleRoom = (room) => {
    setForm((prev) => {
      const existing = prev.rooms.find((r) => r.roomId === room.roomId);
      if (existing) {
        return { ...prev, rooms: prev.rooms.filter((r) => r.roomId !== room.roomId) };
      }
      return {
        ...prev,
        rooms: [...prev.rooms, { roomTypeId: room.roomTypeId, roomId: room.roomId }],
      };
    });
  };

  const isRoomSelected = (roomId) => form.rooms.some((r) => r.roomId === roomId);

  const getNights = () => {
    if (!form.checkInDate || !form.checkOutDate) return 0;
    const d1 = new Date(form.checkInDate);
    const d2 = new Date(form.checkOutDate);
    return Math.max(0, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));
  };

  const handleSubmit = async () => {
    if (form.rooms.length === 0) {
      toast.error('Vui lòng chọn ít nhất 1 phòng');
      return;
    }
    setSubmitting(true);
    try {
      const res = await reservationApi.createReservation(form);
      toast.success('Đặt phòng thành công!');
      navigate(`/reservations/${res.data.reservationId}`);
    } catch (err) {
      toast.error(err.message || 'Đặt phòng thất bại');
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (price) => {
    if (!price) return '0';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  const nights = getNights();

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-surface-900">Đặt phòng</h1>
          <div className="w-12 h-0.5 bg-primary-500 mt-2 mb-1" />
          <p className="text-surface-500 mt-1 font-sans">{hotel?.name}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Date & Guests */}
            <div className="card p-6">
              <h2 className="text-lg font-serif font-bold text-surface-900 mb-4 flex items-center gap-2">
                <HiOutlineCalendar className="w-5 h-5 text-primary-500" /> Thông tin đặt phòng
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">Ngày nhận phòng</label>
                  <input type="date" className="input" value={form.checkInDate}
                    onChange={(e) => setForm({ ...form, checkInDate: e.target.value })}
                    min={new Date().toISOString().split('T')[0]} />
                </div>
                <div>
                  <label className="label">Ngày trả phòng</label>
                  <input type="date" className="input" value={form.checkOutDate}
                    onChange={(e) => setForm({ ...form, checkOutDate: e.target.value })}
                    min={form.checkInDate || new Date().toISOString().split('T')[0]} />
                </div>
                <div>
                  <label className="label">Người lớn</label>
                  <select className="input" value={form.adultCount}
                    onChange={(e) => setForm({ ...form, adultCount: parseInt(e.target.value) })}>
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Trẻ em</label>
                  <select className="input" value={form.childCount}
                    onChange={(e) => setForm({ ...form, childCount: parseInt(e.target.value) })}>
                    {[0, 1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <label className="label">Yêu cầu đặc biệt</label>
                <textarea className="input min-h-[80px] resize-y" placeholder="Ví dụ: phòng view biển, giường phụ cho trẻ em..."
                  value={form.specialRequests}
                  onChange={(e) => setForm({ ...form, specialRequests: e.target.value })} />
              </div>
            </div>

            {/* Room Selection */}
            <div className="card p-6">
              <h2 className="text-lg font-serif font-bold text-surface-900 mb-4 flex items-center gap-2">
                <HiOutlineUsers className="w-5 h-5 text-primary-500" /> Chọn phòng
              </h2>
              {availableRooms.length === 0 ? (
                <div className="text-center py-8 text-surface-400 font-sans">
                  {form.checkInDate && form.checkOutDate
                    ? 'Không có phòng trống trong khoảng thời gian này'
                    : 'Vui lòng chọn ngày để xem phòng trống'}
                </div>
              ) : (
                <div className="space-y-3">
                  {availableRooms.map((room) => {
                    const selected = isRoomSelected(room.roomId);
                    return (
                      <button
                        key={room.roomId}
                        onClick={() => toggleRoom(room)}
                        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                          selected ? 'border-primary-500 bg-primary-50' : 'border-surface-100 hover:border-primary-200'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${
                          selected ? 'bg-primary-500 border-primary-500' : 'border-surface-300'
                        }`}>
                          {selected && <HiOutlineCheck className="w-4 h-4 text-white" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-surface-800 font-sans">Phòng {room.roomNumber}</p>
                          <p className="text-sm text-surface-500 font-sans">{room.roomTypeName} • Tầng {room.floorName || room.floorCode}</p>
                        </div>
                        <div className="badge-primary">{room.status}</div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-serif font-bold text-surface-900 mb-4">Tóm tắt đặt phòng</h3>
              <div className="w-8 h-0.5 bg-primary-500 mb-4" />

              <div className="space-y-3 text-sm font-sans">
                <div className="flex justify-between">
                  <span className="text-surface-500">Khách sạn</span>
                  <span className="font-medium text-surface-800 text-right max-w-[180px] truncate">{hotel?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Check-in</span>
                  <span className="font-medium text-surface-800">{form.checkInDate || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Check-out</span>
                  <span className="font-medium text-surface-800">{form.checkOutDate || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Số đêm</span>
                  <span className="font-medium text-surface-800">{nights}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Khách</span>
                  <span className="font-medium text-surface-800">{form.adultCount} NL, {form.childCount} TE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-surface-500">Số phòng</span>
                  <span className="font-medium text-surface-800">{form.rooms.length}</span>
                </div>
              </div>

              <div className="border-t border-surface-100 mt-5 pt-5">
                <button
                  onClick={handleSubmit}
                  disabled={submitting || form.rooms.length === 0}
                  className="btn-primary w-full btn-lg font-sans"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    'Xác nhận đặt phòng'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
