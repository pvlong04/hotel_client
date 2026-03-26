import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeOff, HiOutlineShieldCheck } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function AdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ usernameOrEmail: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.usernameOrEmail, form.password);
      // Check if user has ADMIN or STAFF role
      const roles = user?.roles || [];
      if (!roles.includes('ADMIN') && !roles.includes('STAFF')) {
        setError('Tài khoản không có quyền quản trị. Vui lòng sử dụng trang đăng nhập dành cho khách hàng.');
        // Logout since this is not an admin/staff account
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        setLoading(false);
        return;
      }
      toast.success('Đăng nhập quản trị thành công!');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-surface-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-surface-950 via-surface-900 to-primary-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500/8 rounded-full blur-[100px]" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>

      <div className="relative w-full max-w-md z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-surface-700 to-surface-800 border border-surface-600/50 flex items-center justify-center mx-auto mb-4 shadow-lg">
            <HiOutlineShieldCheck className="w-8 h-8 text-primary-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Quản trị hệ thống</h1>
          <p className="text-surface-400 mt-2">Dành cho Admin và Nhân viên</p>
        </div>

        {/* Login Card */}
        <div className="bg-surface-800/60 backdrop-blur-xl rounded-2xl border border-surface-700/50 p-8 shadow-2xl animate-slide-up">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-scale-in">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="adminEmail" className="block text-sm font-medium text-surface-300 mb-1.5">
                Email hoặc tên đăng nhập
              </label>
              <div className="relative">
                <HiOutlineMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-500" />
                <input
                  id="adminEmail"
                  type="text"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface-700/50 border border-surface-600/50 text-white placeholder-surface-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 hover:border-surface-500"
                  placeholder="admin@hotel.local"
                  value={form.usernameOrEmail}
                  onChange={(e) => setForm({ ...form, usernameOrEmail: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="adminPassword" className="block text-sm font-medium text-surface-300 mb-1.5">
                Mật khẩu
              </label>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-500" />
                <input
                  id="adminPassword"
                  type={showPassword ? 'text' : 'password'}
                  className="w-full pl-11 pr-11 py-2.5 rounded-xl bg-surface-700/50 border border-surface-600/50 text-white placeholder-surface-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 hover:border-surface-500"
                  placeholder="Nhập mật khẩu"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-500 hover:text-surface-300"
                >
                  {showPassword ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-primary-600 text-white hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-surface-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.97]"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <HiOutlineShieldCheck className="w-5 h-5" />
                  Đăng nhập quản trị
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-5 border-t border-surface-700/50">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm text-surface-400 hover:text-primary-400 transition-colors"
            >
              ← Quay lại trang đăng nhập khách hàng
            </Link>
          </div>
        </div>

        {/* Security note */}
        <p className="text-center text-xs text-surface-600 mt-6">
          🔒 Kết nối bảo mật — Chỉ dành cho nhân viên có quyền truy cập
        </p>
      </div>
    </div>
  );
}
