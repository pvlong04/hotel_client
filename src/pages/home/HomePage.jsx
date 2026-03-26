import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineSearch, HiOutlineCalendar, HiOutlineUsers, HiOutlineLocationMarker, HiOutlineStar, HiOutlineShieldCheck } from 'react-icons/hi';

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({
    keyword: '',
    checkInDate: '',
    checkOutDate: '',
    adults: 2,
    children: 0,
  });

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(search).forEach(([key, val]) => {
      if (val !== '' && val !== 0) params.set(key, val);
    });
    navigate(`/hotels?${params.toString()}`);
  };

  const features = [
    { icon: HiOutlineSearch, title: 'Tìm kiếm thông minh', desc: 'Tìm phòng phù hợp với nhu cầu và ngân sách của bạn một cách dễ dàng' },
    { icon: HiOutlineStar, title: 'Trải nghiệm đẳng cấp', desc: 'Dịch vụ 5 sao với tiêu chuẩn chất lượng quốc tế' },
    { icon: HiOutlineLocationMarker, title: 'Vị trí đắc địa', desc: 'Tọa lạc tại những vị trí đẹp nhất các thành phố lớn' },
    { icon: HiOutlineShieldCheck, title: 'Đặt phòng an toàn', desc: 'Bảo mật thông tin và chính sách hủy linh hoạt' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[650px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/hotel-hero.png"
            alt="Luxury Hotel Resort"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-950/40 via-surface-950/20 to-surface-950/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
              A place to call home on
              <span className="block mt-2">your next adventure</span>
            </h1>
            <div className="w-16 h-0.5 bg-primary-500 mx-auto mt-6 mb-4" />
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-sans font-light">
              Experience the joy of an entire place to yourself
            </p>
          </div>
        </div>

        {/* Search Bar — Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          {/* Section Label */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-primary-400 font-serif text-lg mb-3 font-semibold tracking-wide">Rooms</p>
          </div>

          <div className="bg-surface-950/90 backdrop-blur-md border-t border-surface-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <form onSubmit={handleSearch}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  {/* Check-in */}
                  <div className="md:col-span-3">
                    <label className="block text-xs text-surface-400 mb-1.5 font-sans uppercase tracking-wider">
                      <HiOutlineCalendar className="w-3.5 h-3.5 inline mr-1" /> Check In
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2.5 rounded bg-surface-800 border border-surface-700 text-white text-sm focus:outline-none focus:border-primary-500 font-sans"
                      value={search.checkInDate}
                      onChange={(e) => setSearch({ ...search, checkInDate: e.target.value })}
                      min={new Date().toISOString().split('T')[0]}
                      placeholder="Enter date"
                    />
                  </div>

                  {/* Check-out */}
                  <div className="md:col-span-3">
                    <label className="block text-xs text-surface-400 mb-1.5 font-sans uppercase tracking-wider">
                      <HiOutlineCalendar className="w-3.5 h-3.5 inline mr-1" /> Check Out
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2.5 rounded bg-surface-800 border border-surface-700 text-white text-sm focus:outline-none focus:border-primary-500 font-sans"
                      value={search.checkOutDate}
                      onChange={(e) => setSearch({ ...search, checkOutDate: e.target.value })}
                      min={search.checkInDate || new Date().toISOString().split('T')[0]}
                      placeholder="Enter date"
                    />
                  </div>

                  {/* Guests */}
                  <div className="md:col-span-3">
                    <label className="block text-xs text-surface-400 mb-1.5 font-sans uppercase tracking-wider">
                      <HiOutlineUsers className="w-3.5 h-3.5 inline mr-1" /> Guests
                    </label>
                    <select
                      className="w-full px-3 py-2.5 rounded bg-surface-800 border border-surface-700 text-white text-sm focus:outline-none focus:border-primary-500 appearance-none font-sans"
                      value={search.adults}
                      onChange={(e) => setSearch({ ...search, adults: parseInt(e.target.value) })}
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>{n} rooms, {n * 2} adults, 0 children</option>
                      ))}
                    </select>
                  </div>

                  {/* Search Button */}
                  <div className="md:col-span-3">
                    <button type="submit" className="w-full bg-primary-500 hover:bg-primary-600 text-white py-2.5 px-6 rounded flex items-center justify-center gap-2 transition-colors text-sm font-semibold font-sans">
                      <HiOutlineSearch className="w-4 h-4" />
                      TÌM KIẾM
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-surface-100 py-3 border-b border-surface-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2 text-sm text-surface-600 font-sans">
          <span>Our customers say</span>
          <span className="font-bold text-surface-800">Great</span>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="w-5 h-5 bg-emerald-500 text-white text-xs flex items-center justify-center font-bold">★</span>
            ))}
          </div>
          <span className="text-surface-500">4.2 out of 5 based on 89,311 reviews</span>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-title">Tại sao chọn chúng tôi?</h2>
            <div className="luxury-divider" />
            <p className="section-subtitle">Trải nghiệm đặt phòng đơn giản, nhanh chóng và đáng tin cậy</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card-hover p-8 text-center group">
                <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary-100 transition-colors border border-primary-200">
                  <f.icon className="w-7 h-7 text-primary-500" />
                </div>
                <h3 className="text-lg font-bold text-surface-900 mb-2 font-serif">{f.title}</h3>
                <p className="text-surface-500 text-sm leading-relaxed font-sans">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-surface-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/hotel-hero.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-3">Sẵn sàng cho chuyến đi tiếp theo?</h2>
          <div className="w-16 h-0.5 bg-primary-500 mx-auto my-5" />
          <p className="text-surface-400 text-lg mb-8 max-w-xl mx-auto font-sans">
            Đăng ký ngay để nhận ưu đãi đặc biệt và bắt đầu trải nghiệm đẳng cấp
          </p>
          <button onClick={() => navigate('/register')} className="btn bg-primary-500 text-white font-sans font-bold btn-lg hover:bg-primary-600 hover:shadow-glow tracking-wide">
            ĐĂNG KÝ MIỄN PHÍ
          </button>
        </div>
      </section>
    </div>
  );
}
