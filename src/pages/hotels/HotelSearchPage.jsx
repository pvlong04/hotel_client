import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import hotelApi from '../../api/hotelApi';
import { HiOutlineStar, HiOutlineLocationMarker, HiOutlineSearch, HiOutlineAdjustments } from 'react-icons/hi';
import toast from 'react-hot-toast';

export default function HotelSearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 0, totalPages: 0, totalElements: 0 });
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    checkInDate: searchParams.get('checkInDate') || '',
    checkOutDate: searchParams.get('checkOutDate') || '',
    adults: parseInt(searchParams.get('adults')) || 2,
    children: parseInt(searchParams.get('children')) || 0,
    minStarRating: searchParams.get('minStarRating') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sortBy: searchParams.get('sortBy') || 'name',
    sortDirection: searchParams.get('sortDirection') || 'asc',
    page: parseInt(searchParams.get('page')) || 0,
    size: 9,
  });

  const fetchHotels = async (params = filters) => {
    setLoading(true);
    try {
      const cleanParams = {};
      Object.entries(params).forEach(([key, val]) => {
        if (val !== '' && val !== null && val !== undefined) cleanParams[key] = val;
      });
      const res = await hotelApi.searchHotels(cleanParams);
      setHotels(res.data?.content || []);
      setPagination({
        page: res.data?.page || 0,
        totalPages: res.data?.totalPages || 0,
        totalElements: res.data?.totalElements || 0,
      });
    } catch (err) {
      toast.error('Không thể tải danh sách khách sạn');
      setHotels([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const updated = { ...filters, page: 0 };
    setFilters(updated);
    const params = new URLSearchParams();
    Object.entries(updated).forEach(([k, v]) => {
      if (v !== '' && v !== 0 && v !== null) params.set(k, v);
    });
    setSearchParams(params);
    fetchHotels(updated);
  };

  const handlePageChange = (newPage) => {
    const updated = { ...filters, page: newPage };
    setFilters(updated);
    fetchHotels(updated);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatPrice = (price) => {
    if (!price) return 'Liên hệ';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Search Header */}
      <div className="bg-surface-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-serif font-bold text-white mb-5">Tìm kiếm khách sạn</h1>
          <form onSubmit={handleSearch}>
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-500" />
                <input
                  type="text"
                  placeholder="Tìm theo tên hoặc địa chỉ..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:outline-none focus:border-primary-500 text-sm font-sans"
                  value={filters.keyword}
                  onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                />
              </div>
              <input type="date" className="px-3 py-2.5 rounded-lg bg-surface-800 border border-surface-700 text-white text-sm focus:outline-none focus:border-primary-500 font-sans w-auto"
                value={filters.checkInDate}
                onChange={(e) => setFilters({ ...filters, checkInDate: e.target.value })} />
              <input type="date" className="px-3 py-2.5 rounded-lg bg-surface-800 border border-surface-700 text-white text-sm focus:outline-none focus:border-primary-500 font-sans w-auto"
                value={filters.checkOutDate}
                onChange={(e) => setFilters({ ...filters, checkOutDate: e.target.value })} />
              <button type="submit" className="btn-primary font-sans">
                <HiOutlineSearch className="w-5 h-5" /> Tìm kiếm
              </button>
              <button type="button" onClick={() => setShowFilters(!showFilters)} className="btn-secondary md:hidden font-sans">
                <HiOutlineAdjustments className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-64 shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="card p-5 sticky top-24">
              <h3 className="font-serif font-bold text-surface-800 mb-4">Bộ lọc</h3>
              <div className="w-8 h-0.5 bg-primary-500 mb-4" />

              <div className="space-y-4">
                <div>
                  <label className="label">Hạng sao tối thiểu</label>
                  <select className="input" value={filters.minStarRating}
                    onChange={(e) => setFilters({ ...filters, minStarRating: e.target.value })}>
                    <option value="">Tất cả</option>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <option key={s} value={s}>{s} sao trở lên</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label">Giá tối đa (VNĐ)</label>
                  <input type="number" className="input" placeholder="Không giới hạn" value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
                </div>

                <div>
                  <label className="label">Sắp xếp theo</label>
                  <select className="input" value={filters.sortBy}
                    onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}>
                    <option value="name">Tên</option>
                    <option value="rating">Đánh giá</option>
                    <option value="starRating">Hạng sao</option>
                  </select>
                </div>

                <div>
                  <label className="label">Thứ tự</label>
                  <select className="input" value={filters.sortDirection}
                    onChange={(e) => setFilters({ ...filters, sortDirection: e.target.value })}>
                    <option value="asc">Tăng dần</option>
                    <option value="desc">Giảm dần</option>
                  </select>
                </div>

                <button onClick={handleSearch} className="btn-primary w-full font-sans">Áp dụng</button>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-surface-500 text-sm font-sans">
                Tìm thấy <span className="font-semibold text-surface-800">{pagination.totalElements}</span> khách sạn
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="card animate-pulse">
                    <div className="h-48 bg-surface-200" />
                    <div className="p-5 space-y-3">
                      <div className="h-5 bg-surface-200 rounded w-3/4" />
                      <div className="h-4 bg-surface-200 rounded w-1/2" />
                      <div className="h-4 bg-surface-200 rounded w-1/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : hotels.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-surface-100 flex items-center justify-center mx-auto mb-4">
                  <HiOutlineSearch className="w-10 h-10 text-surface-300" />
                </div>
                <h3 className="text-lg font-serif font-semibold text-surface-700">Không tìm thấy khách sạn</h3>
                <p className="text-surface-400 mt-2 font-sans">Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {hotels.map((hotel) => (
                    <Link key={hotel.hotelId} to={`/hotels/${hotel.hotelId}`} className="card-hover group">
                      <div className="relative h-48 bg-surface-100 overflow-hidden">
                        {hotel.primaryImageUrl ? (
                          <img src={hotel.primaryImageUrl} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
                            <span className="text-4xl">🏨</span>
                          </div>
                        )}
                        {hotel.starRating && (
                          <div className="absolute top-3 left-3 badge bg-white/90 text-amber-600 backdrop-blur-sm font-sans">
                            <HiOutlineStar className="w-3.5 h-3.5 mr-1 fill-amber-400 text-amber-400" />
                            {hotel.starRating} sao
                          </div>
                        )}
                        {hotel.availableRooms != null && (
                          <div className="absolute top-3 right-3 badge bg-emerald-500 text-white font-sans">
                            {hotel.availableRooms} phòng trống
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif font-bold text-surface-900 group-hover:text-primary-600 transition-colors line-clamp-1">
                          {hotel.name}
                        </h3>
                        <p className="text-sm text-surface-500 mt-1 flex items-center gap-1 line-clamp-1 font-sans">
                          <HiOutlineLocationMarker className="w-4 h-4 shrink-0" /> {hotel.address}
                        </p>
                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-surface-100">
                          <div className="flex items-center gap-1 text-sm font-sans">
                            {hotel.averageRating ? (
                              <>
                                <span className="font-semibold text-primary-600">{parseFloat(hotel.averageRating).toFixed(1)}</span>
                                <span className="text-surface-400">({hotel.reviewCount} đánh giá)</span>
                              </>
                            ) : (
                              <span className="text-surface-400">Chưa có đánh giá</span>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-surface-400 font-sans">Từ</p>
                            <p className="font-bold text-primary-600 font-sans">{formatPrice(hotel.minPrice)}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex justify-center mt-10 gap-2">
                    <button
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 0}
                      className="btn-secondary btn-sm font-sans"
                    >
                      Trước
                    </button>
                    {[...Array(pagination.totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => handlePageChange(i)}
                        className={`btn-sm min-w-[36px] font-sans ${i === pagination.page ? 'btn-primary' : 'btn-secondary'}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page >= pagination.totalPages - 1}
                      className="btn-secondary btn-sm font-sans"
                    >
                      Sau
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
