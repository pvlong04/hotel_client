import { useState, useEffect } from 'react';
import userApi from '../../api/userApi';
import { HiOutlineSearch, HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineBan, HiOutlineCheck } from 'react-icons/hi';
import toast from 'react-hot-toast';

const statusBadge = { ACTIVE: 'badge-success', BANNED: 'badge-danger', PENDING: 'badge-warning' };

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, totalPages: 0, totalElements: 0 });
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ username: '', email: '', password: '', fullName: '', phone: '', roles: ['GUEST'] });

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async (page = 0) => {
    setLoading(true);
    try {
      const params = { page, size: 10 };
      if (keyword) params.keyword = keyword;
      if (statusFilter) params.status = statusFilter;
      const res = await userApi.getAllUsers(params);
      setUsers(res.data?.content || []);
      setPagination({ page: res.data?.page || 0, totalPages: res.data?.totalPages || 0, totalElements: res.data?.totalElements || 0 });
    } catch (err) { toast.error('Không thể tải danh sách users'); }
    finally { setLoading(false); }
  };

  const handleSearch = (e) => { e.preventDefault(); fetchUsers(0); };

  const handleCreate = async () => {
    try {
      await userApi.createUser(form);
      toast.success('Tạo user thành công');
      setShowModal(false);
      resetForm();
      fetchUsers();
    } catch (err) { toast.error(err.message || 'Tạo user thất bại'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xác nhận xóa user này?')) return;
    try {
      await userApi.deleteUser(id);
      toast.success('Đã xóa user');
      fetchUsers(pagination.page);
    } catch (err) { toast.error(err.message || 'Không thể xóa user'); }
  };

  const handleToggleStatus = async (user) => {
    const newStatus = user.status === 'ACTIVE' ? 'BANNED' : 'ACTIVE';
    try {
      await userApi.updateUserStatus(user.userId, newStatus);
      toast.success(`Đã ${newStatus === 'BANNED' ? 'khóa' : 'mở khóa'} tài khoản`);
      fetchUsers(pagination.page);
    } catch (err) { toast.error(err.message || 'Thao tác thất bại'); }
  };

  const resetForm = () => setForm({ username: '', email: '', password: '', fullName: '', phone: '', roles: ['GUEST'] });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Quản lý người dùng</h1>
          <p className="text-surface-500 text-sm">{pagination.totalElements} users</p>
        </div>
        <button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary">
          <HiOutlinePlus className="w-5 h-5" /> Thêm user
        </button>
      </div>

      {/* Filters */}
      <form onSubmit={handleSearch} className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
            <input type="text" className="input pl-11" placeholder="Tìm theo username, email, tên..."
              value={keyword} onChange={(e) => setKeyword(e.target.value)} />
          </div>
          <select className="input w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="ACTIVE">Active</option>
            <option value="BANNED">Banned</option>
            <option value="PENDING">Pending</option>
          </select>
          <button type="submit" className="btn-primary">Tìm kiếm</button>
        </div>
      </form>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface-50 border-b border-surface-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">User</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Roles</th>
                <th className="text-left py-3 px-4 font-semibold text-surface-600">Trạng thái</th>
                <th className="text-right py-3 px-4 font-semibold text-surface-600">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}><td colSpan={5} className="py-4 px-4"><div className="h-5 bg-surface-200 rounded animate-pulse" /></td></tr>
                ))
              ) : users.length === 0 ? (
                <tr><td colSpan={5} className="py-10 text-center text-surface-400">Không có dữ liệu</td></tr>
              ) : (
                users.map((u) => (
                  <tr key={u.userId} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-semibold text-sm">
                          {u.fullName?.charAt(0) || u.username?.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-surface-800">{u.fullName || u.username}</p>
                          <p className="text-xs text-surface-400">@{u.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-surface-600">{u.email}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">{u.roles?.map((r) => <span key={r} className="badge-primary">{r}</span>)}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={statusBadge[u.status] || 'badge'}>{u.status}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => handleToggleStatus(u)} className="btn-ghost btn-sm" title={u.status === 'ACTIVE' ? 'Khóa' : 'Mở khóa'}>
                          {u.status === 'ACTIVE' ? <HiOutlineBan className="w-4 h-4 text-red-500" /> : <HiOutlineCheck className="w-4 h-4 text-emerald-500" />}
                        </button>
                        <button onClick={() => handleDelete(u.userId)} className="btn-ghost btn-sm" title="Xóa">
                          <HiOutlineTrash className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center py-4 border-t border-surface-100 gap-2">
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button key={i} onClick={() => fetchUsers(i)}
                className={`btn-sm min-w-[36px] ${i === pagination.page ? 'btn-primary' : 'btn-secondary'}`}>
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl shadow-glass w-full max-w-md p-6 animate-scale-in">
            <h2 className="text-xl font-bold text-surface-900 mb-4">Thêm người dùng</h2>
            <div className="space-y-4">
              <div><label className="label">Username</label><input className="input" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></div>
              <div><label className="label">Email</label><input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">Mật khẩu</label><input type="password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
              <div><label className="label">Họ tên</label><input className="input" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} /></div>
              <div>
                <label className="label">Role</label>
                <select className="input" value={form.roles[0]} onChange={(e) => setForm({ ...form, roles: [e.target.value] })}>
                  <option value="GUEST">GUEST</option><option value="STAFF">STAFF</option><option value="ADMIN">ADMIN</option>
                </select>
              </div>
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
