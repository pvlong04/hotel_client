import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed, HiOutlinePhone, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '', email: '', password: '', fullName: '', phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      toast.success('Đăng ký thành công!');
      navigate('/');
    } catch (err) {
      setError(err.message || 'Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  const updateForm = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-surface-50">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-primary-100/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 -left-20 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-serif font-bold text-surface-900">Tạo tài khoản</h1>
          <div className="w-12 h-0.5 bg-primary-500 mx-auto mt-3 mb-2" />
          <p className="text-surface-500 font-sans">Đăng ký để bắt đầu đặt phòng</p>
        </div>

        <div className="card p-8 animate-slide-up">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm animate-scale-in font-sans">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="label">Họ và tên</label>
              <div className="relative">
                <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input id="fullName" type="text" className="input pl-11" placeholder="Nguyễn Văn A"
                  value={form.fullName} onChange={(e) => updateForm('fullName', e.target.value)} required />
              </div>
            </div>

            <div>
              <label htmlFor="username" className="label">Tên đăng nhập</label>
              <div className="relative">
                <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input id="username" type="text" className="input pl-11" placeholder="username (8-50 ký tự)"
                  value={form.username} onChange={(e) => updateForm('username', e.target.value)} required minLength={8} />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="label">Email</label>
              <div className="relative">
                <HiOutlineMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input id="email" type="email" className="input pl-11" placeholder="email@example.com"
                  value={form.email} onChange={(e) => updateForm('email', e.target.value)} required />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="label">Số điện thoại <span className="text-surface-400">(tùy chọn)</span></label>
              <div className="relative">
                <HiOutlinePhone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input id="phone" type="tel" className="input pl-11" placeholder="0912 345 678"
                  value={form.phone} onChange={(e) => updateForm('phone', e.target.value)} />
              </div>
            </div>

            <div>
              <label htmlFor="regPassword" className="label">Mật khẩu</label>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
                <input id="regPassword" type={showPassword ? 'text' : 'password'} className="input pl-11 pr-11"
                  placeholder="Ít nhất 6 ký tự" value={form.password}
                  onChange={(e) => updateForm('password', e.target.value)} required minLength={6} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
                  {showPassword ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full btn-lg mt-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Đăng ký'
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-surface-500 font-sans">
            Đã có tài khoản?{' '}
            <Link to="/login" className="text-primary-600 font-semibold hover:text-primary-700">
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
