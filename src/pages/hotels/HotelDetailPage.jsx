import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import hotelApi from '../../api/hotelApi';
import roomApi from '../../api/roomApi';
import { useAuth } from '../../contexts/AuthContext';
import { HiOutlineStar, HiOutlineLocationMarker, HiOutlineCalendar, HiOutlineUsers, HiOutlinePhotograph } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function HotelDetailPage() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  const [availability, setAvailability] = useState({
    checkIn: '',
    checkOut: '',
  });

  useEffect(() => {
    fetchHotel();
  }, [hotelId]);

  const fetchHotel = async () => {
    setLoading(true);
    try {
      const res = await hotelApi.getHotelById(parseInt(hotelId));
      setHotel(res.data);
    } catch (err) {
      toast.error('Không thể tải thông tin khách sạn');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckAvailability = async () => {
    if (!availability.checkIn || !availability.checkOut) {
      toast.error('Vui lòng chọn ngày check-in và check-out');
      return;
    }
    try {
      const res = await roomApi.getAvailableRooms(parseInt(hotelId), availability.checkIn, availability.checkOut);
      setRooms(res.data || []);
      if (res.data?.length === 0) {
        toast('Không có phòng trống trong khoảng thời gian này', { icon: '😢' });
      }
    } catch (err) {
      toast.error('Không thể kiểm tra phòng trống');
    }
  };

  const handleBooking = () => {
    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để đặt phòng');
      navigate('/login');
      return;
    }
    navigate(`/booking/${hotelId}?checkIn=${availability.checkIn}&checkOut=${availability.checkOut}`);
  };

  const formatPrice = (price) => {
    if (!price) return 'Liên hệ';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-50">
        <div className="h-80 bg-surface-200 animate-pulse" />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="h-8 bg-surface-200 rounded w-1/3 animate-pulse mb-4" />
          <div className="h-5 bg-surface-200 rounded w-1/2 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-serif font-semibold text-surface-700">Không tìm thấy khách sạn</p>
          <button onClick={() => navigate('/hotels')} className="btn-primary mt-4 font-sans">Quay lại tìm kiếm</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Hero Image */}
      <div className="relative h-72 md:h-96 bg-surface-900 overflow-hidden">
        {hotel.primaryImageUrl ? (
          <img src={hotel.primaryImageUrl} alt={hotel.name} className="w-full h-full object-cover opacity-80" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface-800 to-surface-900">
            <span className="text-8xl">🏨</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950/70 via-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            {hotel.starRating && (
              <div className="flex items-center gap-1 mb-2">
                {[...Array(hotel.starRating)].map((_, i) => (
                  <HiOutlineStar key={i} className="w-5 h-5 text-primary-400 fill-primary-400" />
                ))}
              </div>
            )}
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white">{hotel.name}</h1>
            <p className="text-white/80 mt-2 flex items-center gap-2 text-lg font-sans">
              <HiOutlineLocationMarker className="w-5 h-5" /> {hotel.address}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="card p-6">
              <h2 className="text-xl font-serif font-bold text-surface-900 mb-4">Tổng quan</h2>
              <div className="w-10 h-0.5 bg-primary-500 mb-5" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {hotel.averageRating && (
                  <div className="text-center p-4 rounded-xl bg-primary-50 border border-primary-100">
                    <p className="text-2xl font-bold text-primary-600 font-sans">{parseFloat(hotel.averageRating).toFixed(1)}</p>
                    <p className="text-xs text-surface-500 mt-1 font-sans">{hotel.reviewCount} đánh giá</p>
                  </div>
                )}
                {hotel.minPrice && (
                  <div className="text-center p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <p className="text-lg font-bold text-emerald-600 font-sans">{formatPrice(hotel.minPrice)}</p>
                    <p className="text-xs text-surface-500 mt-1 font-sans">Giá từ</p>
                  </div>
                )}
                {hotel.availableRooms != null && (
                  <div className="text-center p-4 rounded-xl bg-amber-50 border border-amber-100">
                    <p className="text-2xl font-bold text-amber-600 font-sans">{hotel.availableRooms}</p>
                    <p className="text-xs text-surface-500 mt-1 font-sans">Phòng trống</p>
                  </div>
                )}
                {hotel.starRating && (
                  <div className="text-center p-4 rounded-xl bg-primary-50 border border-primary-100">
                    <p className="text-2xl font-bold text-primary-600 font-sans">{hotel.starRating}⭐</p>
                    <p className="text-xs text-surface-500 mt-1 font-sans">Hạng sao</p>
                  </div>
                )}
              </div>
            </div>

            {/* Image Gallery */}
            {hotel.images?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-serif font-bold text-surface-900 mb-4 flex items-center gap-2">
                  <HiOutlinePhotograph className="w-5 h-5 text-primary-500" /> Hình ảnh
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {hotel.images.map((img) => (
                    <button
                      key={img.imageId}
                      onClick={() => setSelectedImage(img.url)}
                      className="aspect-video rounded-xl overflow-hidden hover:opacity-90 transition-opacity"
                    >
                      <img src={img.url} alt={img.caption || hotel.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Available Rooms */}
            {rooms.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-serif font-bold text-surface-900 mb-4">Phòng trống</h2>
                <div className="space-y-4">
                  {rooms.map((room) => (
                    <div key={room.roomId} className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 rounded-xl border border-surface-100 hover:border-primary-200 transition-colors">
                      <div className="flex-1">
                        <h3 className="font-semibold text-surface-800 font-sans">Phòng {room.roomNumber}</h3>
                        <p className="text-sm text-surface-500 font-sans">{room.roomTypeName} • Tầng {room.floorName}</p>
                      </div>
                      <div className="badge-primary">{room.status}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-serif font-bold text-surface-900 mb-1">Đặt phòng</h3>
              <p className="text-sm text-surface-500 mb-5 font-sans">Chọn ngày để kiểm tra phòng trống</p>

              <div className="space-y-4">
                <div>
                  <label className="label flex items-center gap-1">
                    <HiOutlineCalendar className="w-4 h-4" /> Ngày nhận phòng
                  </label>
                  <input
                    type="date"
                    className="input"
                    value={availability.checkIn}
                    onChange={(e) => setAvailability({ ...availability, checkIn: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="label flex items-center gap-1">
                    <HiOutlineCalendar className="w-4 h-4" /> Ngày trả phòng
                  </label>
                  <input
                    type="date"
                    className="input"
                    value={availability.checkOut}
                    onChange={(e) => setAvailability({ ...availability, checkOut: e.target.value })}
                    min={availability.checkIn || new Date().toISOString().split('T')[0]}
                  />
                </div>

                <button onClick={handleCheckAvailability} className="btn-secondary w-full font-sans">
                  Kiểm tra phòng trống
                </button>
                <button onClick={handleBooking} className="btn-primary w-full btn-lg font-sans">
                  Đặt phòng ngay
                </button>
              </div>

              {hotel.minPrice && (
                <div className="mt-6 pt-5 border-t border-surface-100">
                  <div className="flex justify-between items-center">
                    <span className="text-surface-500 font-sans">Giá từ</span>
                    <span className="text-2xl font-bold text-primary-600 font-sans">{formatPrice(hotel.minPrice)}</span>
                  </div>
                  <p className="text-xs text-surface-400 text-right mt-1 font-sans">/ đêm</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Image Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="" className="max-w-full max-h-full rounded-2xl animate-scale-in" />
        </div>
      )}
    </div>
  );
}
