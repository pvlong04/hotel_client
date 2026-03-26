import { useState, useEffect } from 'react';
import hotelApi from '../../api/hotelApi';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineStar } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function HotelsPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', address: '', starRating: 3, latitude: '', longitude: '' });

  useEffect(() => { fetchHotels(); }, []);

  const fetchHotels = async () => {
    setLoading(true);
    try {
      const res = await hotelApi.searchHotels({ page: 0, size: 100 });
      setHotels(res.data?.content || []);
    } catch (err) { toast.error('Không thể tải danh sách khách sạn'); }
    finally { setLoading(false); }
  };

  const handleSave = async () => {
    try {
      const data = { ...form, starRating: parseInt(form.starRating) };
      if (data.latitude) data.latitude = parseFloat(data.latitude);
      if (data.longitude) data.longitude = parseFloat(data.longitude);
      if (editing) {
        await hotelApi.updateHotel(editing, data);
        toast.success('Cập nhật khách sạn thành công');
      } else {
        await hotelApi.createHotel(data);
        toast.success('Tạo khách sạn thành công');
      }
      setShowModal(false);
      setEditing(null);
      fetchHotels();
    } catch (err) { toast.error(err.message || 'Thao tác thất bại'); }
  };

  const handleEdit = (hotel) => {
    setForm({ name: hotel.name, address: hotel.address, starRating: hotel.starRating || 3, latitude: hotel.latitude || '', longitude: hotel.longitude || '' });
    setEditing(hotel.hotelId);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xác nhận xóa khách sạn này?')) return;
    try {
      await hotelApi.deleteHotel(id);
      toast.success('Đã xóa khách sạn');
      fetchHotels();
    } catch (err) { toast.error(err.message || 'Không thể xóa'); }
  };

  const openCreate = () => {
    setForm({ name: '', address: '', starRating: 3, latitude: '', longitude: '' });
    setEditing(null);
    setShowModal(true);
  };

  const formatPrice = (p) => p ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p) : '—';

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Quản lý khách sạn</h1>
          <p className="text-surface-500 text-sm">{hotels.length} khách sạn</p>
        </div>
        <button onClick={openCreate} className="btn-primary"><HiOutlinePlus className="w-5 h-5" /> Thêm khách sạn</button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card p-5 animate-pulse"><div className="h-5 bg-surface-200 rounded w-3/4 mb-3" /><div className="h-4 bg-surface-200 rounded w-1/2" /></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <div key={hotel.hotelId} className="card-hover p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-surface-900 truncate">{hotel.name}</h3>
                  <p className="text-sm text-surface-500 truncate mt-1">{hotel.address}</p>
                </div>
                <div className="flex gap-1 ml-2">
                  <button onClick={() => handleEdit(hotel)} className="btn-ghost btn-sm"><HiOutlinePencil className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(hotel.hotelId)} className="btn-ghost btn-sm"><HiOutlineTrash className="w-4 h-4 text-red-500" /></button>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                {hotel.starRating && (
                  <span className="flex items-center gap-1 text-amber-600">
                    <HiOutlineStar className="w-4 h-4 fill-amber-400" /> {hotel.starRating} sao
                  </span>
                )}
                {hotel.availableRooms != null && <span className="badge-success">{hotel.availableRooms} phòng trống</span>}
              </div>
              {hotel.minPrice && (
                <p className="text-sm mt-2 text-surface-500">Giá từ: <span className="font-bold text-primary-600">{formatPrice(hotel.minPrice)}</span></p>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl shadow-glass w-full max-w-md p-6 animate-scale-in">
            <h2 className="text-xl font-bold text-surface-900 mb-4">{editing ? 'Sửa khách sạn' : 'Thêm khách sạn'}</h2>
            <div className="space-y-4">
              <div><label className="label">Tên khách sạn</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Địa chỉ</label><input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
              <div><label className="label">Số sao</label>
                <select className="input" value={form.starRating} onChange={(e) => setForm({ ...form, starRating: e.target.value })}>
                  {[1,2,3,4,5].map(s => <option key={s} value={s}>{s} sao</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Latitude</label><input type="number" step="any" className="input" value={form.latitude} onChange={(e) => setForm({ ...form, latitude: e.target.value })} /></div>
                <div><label className="label">Longitude</label><input type="number" step="any" className="input" value={form.longitude} onChange={(e) => setForm({ ...form, longitude: e.target.value })} /></div>
              </div>
            </div>
            <div className="flex gap-3 mt-6 justify-end">
              <button onClick={() => { setShowModal(false); setEditing(null); }} className="btn-secondary">Hủy</button>
              <button onClick={handleSave} className="btn-primary">{editing ? 'Cập nhật' : 'Tạo'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
