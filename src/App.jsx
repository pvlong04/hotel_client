import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import HomePage from './pages/home/HomePage';
import LoginPage from './pages/auth/LoginPage';
import AdminLoginPage from './pages/auth/AdminLoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import HotelSearchPage from './pages/hotels/HotelSearchPage';
import HotelDetailPage from './pages/hotels/HotelDetailPage';

// Guest Pages
import BookingPage from './pages/reservations/BookingPage';
import MyReservationsPage from './pages/reservations/MyReservationsPage';
import ReservationDetailPage from './pages/reservations/ReservationDetailPage';
import ProfilePage from './pages/profile/ProfilePage';

// Admin Pages
import DashboardPage from './pages/admin/DashboardPage';
import UsersPage from './pages/admin/UsersPage';
import HotelsPage from './pages/admin/HotelsPage';
import RoomsPage from './pages/admin/RoomsPage';
import AdminReservationsPage from './pages/admin/ReservationsPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1e1b17',
              color: '#f3f1ed',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '14px',
              fontFamily: 'Inter, system-ui, sans-serif',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
        <Routes>
          {/* Public Routes with MainLayout */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/hotels" element={<HotelSearchPage />} />
            <Route path="/hotels/:hotelId" element={<HotelDetailPage />} />

            {/* Protected Guest Routes */}
            <Route path="/booking/:hotelId" element={
              <ProtectedRoute><BookingPage /></ProtectedRoute>
            } />
            <Route path="/my-reservations" element={
              <ProtectedRoute><MyReservationsPage /></ProtectedRoute>
            } />
            <Route path="/reservations/:reservationId" element={
              <ProtectedRoute><ReservationDetailPage /></ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute><ProfilePage /></ProtectedRoute>
            } />
          </Route>

          {/* Admin Login - standalone page (no MainLayout) */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Admin Routes with AdminLayout */}
          <Route element={
            <ProtectedRoute roles={['ADMIN', 'STAFF']}><AdminLayout /></ProtectedRoute>
          }>
            <Route path="/admin/dashboard" element={<DashboardPage />} />
            <Route path="/admin/users" element={<UsersPage />} />
            <Route path="/admin/hotels" element={<HotelsPage />} />
            <Route path="/admin/rooms" element={<RoomsPage />} />
            <Route path="/admin/reservations" element={<AdminReservationsPage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-surface-50">
              <div className="text-center">
                <p className="text-7xl font-serif font-bold text-primary-500">404</p>
                <p className="text-xl font-serif font-semibold text-surface-700 mt-4">Trang không tồn tại</p>
                <div className="w-12 h-0.5 bg-primary-500 mx-auto mt-4 mb-6" />
                <a href="/" className="btn-primary mt-2 inline-flex font-sans">Về trang chủ</a>
              </div>
            </div>
          } />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
