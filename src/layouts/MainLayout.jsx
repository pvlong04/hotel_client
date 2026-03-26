import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { HiOutlineMenu, HiOutlineX, HiOutlineUser, HiOutlineLogout, HiOutlineLogin, HiOutlineClipboardList, HiOutlineCog, HiOutlineMail, HiOutlinePhone, HiOutlineGlobe } from 'react-icons/hi';

export default function MainLayout() {
  const { user, isAuthenticated, isAdmin, isStaff, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Info Bar */}
      <div className="bg-surface-950 text-surface-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
          <div className="hidden sm:flex items-center gap-4">
            <a href="mailto:support@hotelbooking.vn" className="flex items-center gap-1.5 hover:text-primary-400 transition-colors">
              <HiOutlineMail className="w-3.5 h-3.5" /> support@hotelbooking.vn
            </a>
            <a href="tel:+84123456789" className="flex items-center gap-1.5 hover:text-primary-400 transition-colors">
              <HiOutlinePhone className="w-3.5 h-3.5" /> +123 · 456.789
            </a>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            {isAuthenticated ? (
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-1.5 hover:text-primary-400 transition-colors"
              >
                <HiOutlineUser className="w-3.5 h-3.5" /> {user?.fullName || user?.username}
              </button>
            ) : (
              <Link to="/login" className="flex items-center gap-1.5 hover:text-primary-400 transition-colors">
                <HiOutlineLogin className="w-3.5 h-3.5" /> ĐĂNG NHẬP
              </Link>
            )}
            <span className="flex items-center gap-1.5">
              <HiOutlineGlobe className="w-3.5 h-3.5" /> TIẾNG VIỆT
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-surface-950/95 backdrop-blur-md border-b border-surface-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Row 1: Logo + Action Buttons */}
          <div className="flex items-center justify-between h-16">
            {/* Left Nav (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link to="/hotels" className="px-3 py-2 text-xs tracking-widest text-surface-300 hover:text-primary-400 transition-colors uppercase font-sans">
                Khách sạn
              </Link>
              {isAuthenticated && (
                <Link to="/my-reservations" className="px-3 py-2 text-xs tracking-widest text-surface-300 hover:text-primary-400 transition-colors uppercase font-sans">
                  Đặt phòng
                </Link>
              )}
            </nav>

            {/* Logo Center */}
            <Link to="/" className="flex flex-col items-center group mx-auto lg:mx-0">
              <span className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wider">
                LUXURY HOTEL
              </span>
              <span className="text-[10px] tracking-[0.3em] text-primary-400 font-sans uppercase">
                & Resort
              </span>
            </Link>

            {/* Right Nav (Desktop) */}
            <div className="hidden lg:flex items-center gap-3">
              {isStaff() && (
                <Link to="/admin/dashboard" className="px-3 py-2 text-xs tracking-widest text-surface-300 hover:text-primary-400 transition-colors uppercase font-sans">
                  Quản trị
                </Link>
              )}
              <Link to="/hotels" className="btn bg-primary-500 text-white text-xs tracking-widest uppercase px-6 py-2 hover:bg-primary-600 font-sans">
                ĐẶT PHÒNG NGAY
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-surface-300 hover:text-white hover:bg-surface-800 transition-colors"
            >
              {mobileOpen ? <HiOutlineX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
            </button>
          </div>

          {/* Row 2: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center justify-center gap-0 border-t border-surface-800/50 -mx-4 px-4">
            <Link to="/" className="px-5 py-3 text-xs tracking-widest text-surface-300 hover:text-primary-400 transition-colors uppercase font-sans font-medium">
              Trang chủ
            </Link>
            <Link to="/hotels" className="px-5 py-3 text-xs tracking-widest text-surface-300 hover:text-primary-400 transition-colors uppercase font-sans font-medium">
              Phòng & Suites
            </Link>
            <span className="px-5 py-3 text-xs tracking-widest text-surface-400 uppercase font-sans font-medium cursor-default">
              Tiện ích & Dịch vụ
            </span>
            <span className="px-5 py-3 text-xs tracking-widest text-surface-400 uppercase font-sans font-medium cursor-default">
              Ưu đãi
            </span>
            <span className="px-5 py-3 text-xs tracking-widest text-surface-400 uppercase font-sans font-medium cursor-default">
              Tin tức
            </span>
            {isAuthenticated && (
              <Link to="/profile" className="px-5 py-3 text-xs tracking-widest text-surface-300 hover:text-primary-400 transition-colors uppercase font-sans font-medium">
                Hồ sơ
              </Link>
            )}
          </nav>
        </div>

        {/* Profile Dropdown */}
        {profileOpen && isAuthenticated && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
            <div className="absolute right-4 top-20 w-56 bg-white rounded-xl shadow-luxury border border-surface-100 py-2 z-50 animate-slide-down">
              <div className="px-4 py-2 border-b border-surface-100">
                <p className="text-sm font-semibold text-surface-800 font-sans">{user?.fullName}</p>
                <p className="text-xs text-surface-500 font-sans">{user?.email}</p>
              </div>
              <Link
                to="/profile"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-surface-600 hover:bg-primary-50 hover:text-primary-700 transition-colors font-sans"
              >
                <HiOutlineUser className="w-4 h-4" /> Hồ sơ cá nhân
              </Link>
              <Link
                to="/my-reservations"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-surface-600 hover:bg-primary-50 hover:text-primary-700 transition-colors font-sans"
              >
                <HiOutlineClipboardList className="w-4 h-4" /> Đơn đặt phòng
              </Link>
              {isStaff() && (
                <Link
                  to="/admin/dashboard"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-surface-600 hover:bg-primary-50 hover:text-primary-700 transition-colors font-sans"
                >
                  <HiOutlineCog className="w-4 h-4" /> Quản trị
                </Link>
              )}
              <div className="border-t border-surface-100 mt-1 pt-1">
                <button
                  onClick={() => { setProfileOpen(false); handleLogout(); }}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 w-full transition-colors font-sans"
                >
                  <HiOutlineLogout className="w-4 h-4" /> Đăng xuất
                </button>
              </div>
            </div>
          </>
        )}

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-surface-800 bg-surface-950 animate-slide-down">
            <div className="px-4 py-4 space-y-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-surface-300 hover:bg-surface-800 hover:text-primary-400 font-medium font-sans text-sm">
                Trang chủ
              </Link>
              <Link to="/hotels" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-surface-300 hover:bg-surface-800 hover:text-primary-400 font-medium font-sans text-sm">
                Phòng & Suites
              </Link>
              {isAuthenticated ? (
                <>
                  <Link to="/my-reservations" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-surface-300 hover:bg-surface-800 hover:text-primary-400 font-medium font-sans text-sm">
                    Đơn đặt phòng
                  </Link>
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-surface-300 hover:bg-surface-800 hover:text-primary-400 font-medium font-sans text-sm">
                    Hồ sơ cá nhân
                  </Link>
                  {isStaff() && (
                    <Link to="/admin/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-2.5 rounded-lg text-surface-300 hover:bg-surface-800 hover:text-primary-400 font-medium font-sans text-sm">
                      Quản trị
                    </Link>
                  )}
                  <button onClick={() => { setMobileOpen(false); handleLogout(); }} className="block w-full text-left px-4 py-2.5 rounded-lg text-red-400 hover:bg-red-900/20 font-medium font-sans text-sm">
                    Đăng xuất
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-3">
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-ghost flex-1 text-center text-surface-300 border border-surface-700 text-sm">
                    Đăng nhập
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary flex-1 text-center text-sm">
                    Đăng ký
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-surface-950 text-surface-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="mb-5">
                <h3 className="text-2xl font-serif font-bold text-white tracking-wider">LUXURY HOTEL</h3>
                <p className="text-[10px] tracking-[0.3em] text-primary-400 font-sans uppercase mt-0.5">& Resort</p>
              </div>
              <p className="text-surface-400 text-sm leading-relaxed max-w-md font-sans">
                Trải nghiệm nghỉ dưỡng đẳng cấp với dịch vụ hoàn hảo. Khám phá không gian sang trọng, ẩm thực tinh tế và những khoảnh khắc đáng nhớ.
              </p>
              <div className="flex gap-3 mt-5">
                {['Facebook', 'Instagram', 'Twitter'].map((s) => (
                  <span key={s} className="w-9 h-9 rounded-full border border-surface-700 flex items-center justify-center text-xs text-surface-400 hover:border-primary-500 hover:text-primary-400 transition-colors cursor-pointer font-sans">
                    {s[0]}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-serif font-semibold mb-4 text-sm tracking-wide">LIÊN KẾT</h4>
              <div className="w-8 h-0.5 bg-primary-500 mb-4" />
              <div className="space-y-2.5">
                <Link to="/" className="block text-sm text-surface-400 hover:text-primary-400 transition-colors font-sans">Trang chủ</Link>
                <Link to="/hotels" className="block text-sm text-surface-400 hover:text-primary-400 transition-colors font-sans">Phòng & Suites</Link>
                <span className="block text-sm text-surface-500 font-sans">Tiện ích & Dịch vụ</span>
                <span className="block text-sm text-surface-500 font-sans">Ưu đãi</span>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-serif font-semibold mb-4 text-sm tracking-wide">LIÊN HỆ</h4>
              <div className="w-8 h-0.5 bg-primary-500 mb-4" />
              <div className="space-y-2.5 text-sm text-surface-400 font-sans">
                <p className="flex items-center gap-2"><HiOutlineMail className="w-4 h-4 text-primary-500" /> support@hotelbooking.vn</p>
                <p className="flex items-center gap-2"><HiOutlinePhone className="w-4 h-4 text-primary-500" /> 1900 xxxx</p>
                <p>📍 TP. Hồ Chí Minh, Việt Nam</p>
              </div>
            </div>
          </div>

          <div className="border-t border-surface-800 mt-12 pt-8 text-center text-sm text-surface-500 font-sans">
            © {new Date().getFullYear()} Luxury Hotel & Resort. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
