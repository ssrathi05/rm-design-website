import { Routes, Route } from 'react-router-dom';
import { AdminAuthProvider } from './admin/AdminAuthContext.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import ProtectedRoute from './admin/ProtectedRoute.jsx';
import AdminDashboard from './admin/pages/AdminDashboard.jsx';
import AdminLogin from './admin/pages/AdminLogin.jsx';
import EventDetail from './admin/pages/EventDetail.jsx';
import Events from './admin/pages/Events.jsx';
import Bookings from './admin/pages/Bookings.jsx';
import Transactions from './admin/pages/Transactions.jsx';
import { BookingProvider } from './BookingContext.jsx';
import { Layout } from './Layout.jsx';
import HomePage from './HomePage.jsx';
import GalleryPage from './GalleryPage.jsx';
import './App.css';

export default function App() {
  return (
    <AdminAuthProvider>
      <BookingProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="events" element={<Events />} />
              <Route path="events/:eventId" element={<EventDetail />} />
              <Route path="transactions" element={<Transactions />} />
            </Route>
          </Route>
        </Routes>
      </BookingProvider>
    </AdminAuthProvider>
  );
}
