import { useState, useEffect } from 'react';
import roomApi from '../../api/roomApi';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineSearch } from 'react-icons/hi';
import toast from 'react-hot-toast';

const statusBadge = { AVAILABLE: 'badge-success', OCCUPIED: 'badge-warning', MAINTENANCE: 'badge-danger', OUT_OF_SERVICE: 'badge-info' };

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, totalPages: 0 });
  const [hotelId, setHotelId] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ hotelId: '', roomTypeId: '', floorId: '', roomNumber: '', note: '' });

  useEffect(() => { fetchRooms(); }, []);

  const fetchRooms = async (page = 0) => {
    setLoading(true);
    try {
      const params = { page, size: 15 };
      if (hotelId) params.hotelId = parseInt(hotelId);
      if (statusFilter) params.status = statusFilter;
      const res = await roomApi.getRooms(params);
      setRooms(res.data?.content || []);
      setPagination({ page: res.data?.page || 0, totalPages: res.data?.totalPages || 0 });
    } catch (err) { toast.error('Không thể tải danh sách phòng'); }
    finally { setLoading(false); }
  };

  const handleCreate = async () => {
    try {
      const data = { ...form, hotelId: parseInt(form.hotelId), roomTypeId: parseInt(form.roomTypeId) };
      if (form.floorId) data.floorId = parseInt(form.floorId);
      await roomApi.createRoom(data);
      toast.success('Tạo phòng thành công');
      setShowModal(false);
      fetchRooms();
    } catch (err) { toast.error(err.message || 'Tạo phòng thất bại'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xác nhận xóa phòng này?')) return;
    try {
      await roomApi.deleteRoom(id);
      toast.success('Đã xóa phòng');
      fetchRooms(pagination.page);
    } catch (err) { toast.error(err.message || 'Không thể xóa phòng'); }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Quản lý phòng</h1>
        </div>
        <button onClick={() => { setForm({ hotelId: '', roomTypeId: '', floorId: '', roomNumber: '', note: '' }); setShowModal(true); }} className="btn-primary">
          <HiOutlinePlus className="w-5 h-5" /> Thêm phòng
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="number" className="input" placeholder="Hotel ID" value={hotelId} onChange={(e) => setHotelId(e.target.value)} />
          <select className="input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="AVAILABLE">Available</option>
            <option value="OCCUPIED">Occupied</option>
            <option value="MAINTENANCE">Maintenance</option>
            <option value="OUT_OF_SERVICE">Out of Service</option>
          </select>
          <button onClick={() => fetchRooms(0)} className="btn-primary"><HiOutlineSearch className="w-5 h-5" /> Lọc</button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-50 border-b border-surface-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Phòng</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Khách sạn</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Loại phòng</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Tầng</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Trạng thái</th>
                <th className="text-right py-3 px-4 font-semibold text-surface-600">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => <tr key={i}><td colSpan={6} className="py-4 px-4"><div className="h-5 bg-surface-200 rounded animate-pulse" /></td></tr>)
              ) : rooms.length === 0 ? (
                <tr><td colSpan={6} className="py-10 text-center text-surface-400">Không có dữ liệu</td></tr>
              ) : (
                rooms.map((room) => (
                  <tr key={room.roomId} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                    <td className="py-3 px-4 font-medium text-surface-800">{room.roomNumber}</td>
                    <td className="py-3 px-4 text-surface-600">{room.hotelName}</td>
                    <td className="py-3 px-4 text-surface-600">{room.roomTypeName}</td>
                    <td className="py-3 px-4 text-surface-600">{room.floorName || room.floorCode || '—'}</td>
                    <td className="py-3 px-4"><span className={statusBadge[room.status] || 'badge'}>{room.status}</span></td>
                    <td className="py-3 px-4">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => handleDelete(room.roomId)} className="btn-ghost btn-sm"><HiOutlineTrash className="w-4 h-4 text-red-500" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {pagination.totalPages > 1 && (
          <div className="flex justify-center py-4 border-t border-surface-100 gap-2">
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button key={i} onClick={() => fetchRooms(i)} className={`btn-sm min-w-[36px] ${i === pagination.page ? 'btn-primary' : 'btn-secondary'}`}>{i + 1}</button>
            ))}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl shadow-glass w-full max-w-md p-6 animate-scale-in">
            <h2 className="text-xl font-bold text-surface-900 mb-4">Thêm phòng</h2>
            <div className="space-y-4">
              <div><label className="label">Hotel ID</label><input type="number" className="input" value={form.hotelId} onChange={(e) => setForm({ ...form, hotelId: e.target.value })} /></div>
              <div><label className="label">Room Type ID</label><input type="number" className="input" value={form.roomTypeId} onChange={(e) => setForm({ ...form, roomTypeId: e.target.value })} /></div>
              <div><label className="label">Floor ID</label><input type="number" className="input" value={form.floorId} onChange={(e) => setForm({ ...form, floorId: e.target.value })} /></div>
              <div><label className="label">Số phòng</label><input className="input" value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} /></div>
              <div><label className="label">Ghi chú</label><input className="input" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></div>
            </div>
            <div className="flex gap-3 mt-6 justify-end">
              <button onClick={() => setShowModal(false)} className="btn-secondary">Hủy</button>
              <button onClick={handleCreate} className="btn-primary">Tạo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
