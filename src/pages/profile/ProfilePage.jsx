import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import userApi from '../../api/userApi';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineCalendar } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, refreshProfile } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await userApi.getMyProfile();
      setProfile(res.data);
      setForm(res.data);
    } catch (err) {
      toast.error('Không thể tải thông tin cá nhân');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await userApi.updateUser(profile.userId, {
        profile: {
          fullName: form.fullName,
          phone: form.phone,
          address: form.address,
          dob: form.dob,
          gender: form.gender,
          nationalId: form.nationalId,
          nationality: form.nationality,
        },
      });
      toast.success('Cập nhật thành công!');
      setEditing(false);
      await refreshProfile();
      fetchProfile();
    } catch (err) {
      toast.error(err.message || 'Cập nhật thất bại');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="card p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-surface-950 flex items-center justify-center text-primary-400 text-3xl font-serif font-bold border-2 border-primary-500/30">
              {profile?.fullName?.charAt(0) || 'U'}
            </div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-serif font-bold text-surface-900">{profile?.fullName}</h1>
              <p className="text-surface-500 font-sans">@{profile?.username}</p>
              <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                {profile?.roles?.map((role) => (
                  <span key={role} className="badge-primary">{role}</span>
                ))}
                <span className={profile?.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'}>
                  {profile?.status}
                </span>
              </div>
            </div>
            <button onClick={() => setEditing(!editing)} className={editing ? 'btn-danger font-sans' : 'btn-primary font-sans'}>
              {editing ? 'Hủy' : 'Chỉnh sửa'}
            </button>
          </div>
        </div>

        {/* Profile Details */}
        <div className="card p-6">
          <h2 className="text-lg font-serif font-bold text-surface-900 mb-2">Thông tin cá nhân</h2>
          <div className="w-10 h-0.5 bg-primary-500 mb-6" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="label flex items-center gap-1">
                <HiOutlineMail className="w-4 h-4" /> Email
              </label>
              <input type="email" className="input bg-surface-50" value={profile?.email || ''} disabled />
            </div>

            <div>
              <label className="label flex items-center gap-1">
                <HiOutlineUser className="w-4 h-4" /> Họ tên
              </label>
              {editing ? (
                <input type="text" className="input" value={form.fullName || ''}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              ) : (
                <input type="text" className="input bg-surface-50" value={profile?.fullName || ''} disabled />
              )}
            </div>

            <div>
              <label className="label flex items-center gap-1">
                <HiOutlinePhone className="w-4 h-4" /> Số điện thoại
              </label>
              {editing ? (
                <input type="tel" className="input" value={form.phone || ''}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              ) : (
                <input type="text" className="input bg-surface-50" value={profile?.phone || '—'} disabled />
              )}
            </div>

            <div>
              <label className="label flex items-center gap-1">
                <HiOutlineCalendar className="w-4 h-4" /> Ngày sinh
              </label>
              {editing ? (
                <input type="date" className="input" value={form.dob || ''}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })} />
              ) : (
                <input type="text" className="input bg-surface-50" value={profile?.dob || '—'} disabled />
              )}
            </div>

            <div>
              <label className="label">Giới tính</label>
              {editing ? (
                <select className="input" value={form.gender || ''}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                  <option value="">Chưa chọn</option>
                  <option value="MALE">Nam</option>
                  <option value="FEMALE">Nữ</option>
                  <option value="OTHER">Khác</option>
                </select>
              ) : (
                <input type="text" className="input bg-surface-50" value={profile?.gender || '—'} disabled />
              )}
            </div>

            <div>
              <label className="label flex items-center gap-1">
                <HiOutlineLocationMarker className="w-4 h-4" /> Địa chỉ
              </label>
              {editing ? (
                <input type="text" className="input" value={form.address || ''}
                  onChange={(e) => setForm({ ...form, address: e.target.value })} />
              ) : (
                <input type="text" className="input bg-surface-50" value={profile?.address || '—'} disabled />
              )}
            </div>

            <div>
              <label className="label">CMND/CCCD</label>
              {editing ? (
                <input type="text" className="input" value={form.nationalId || ''}
                  onChange={(e) => setForm({ ...form, nationalId: e.target.value })} />
              ) : (
                <input type="text" className="input bg-surface-50" value={profile?.nationalId || '—'} disabled />
              )}
            </div>

            <div>
              <label className="label">Quốc tịch</label>
              {editing ? (
                <input type="text" className="input" value={form.nationality || ''}
                  onChange={(e) => setForm({ ...form, nationality: e.target.value })} />
              ) : (
                <input type="text" className="input bg-surface-50" value={profile?.nationality || '—'} disabled />
              )}
            </div>
          </div>

          {editing && (
            <div className="mt-6 flex gap-3 justify-end">
              <button onClick={() => setEditing(false)} className="btn-secondary font-sans">Hủy</button>
              <button onClick={handleSave} disabled={saving} className="btn-primary font-sans">
                {saving ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Lưu thay đổi'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
