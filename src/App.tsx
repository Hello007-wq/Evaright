import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import { DashboardLayout } from './components/dashboard/DashboardLayout';

// Student Pages
import StudentOverview from './pages/dashboard/StudentOverview';
import Fees from './pages/dashboard/Fees';
import Notices from './pages/dashboard/Notices';

// Admin Pages
import AdminOverview from './pages/admin-dashboard/AdminOverview';
import NoticeManagement from './pages/admin-dashboard/NoticeManagement';
import FeeManagement from './pages/admin-dashboard/FeeManagement';

const AppContent = () => {
  const location = useLocation();
  const isDashboard = location.pathname.includes('/dashboard');
  const isAdmin = location.pathname.startsWith('/admin');
  const isAuth = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="min-h-screen flex flex-col">
      {!isDashboard && !isAdmin && !isAuth && <Navbar />}

      <div className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Student Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout><StudentOverview /></DashboardLayout>} />
          <Route path="/dashboard/fees" element={<DashboardLayout><Fees /></DashboardLayout>} />
          <Route path="/dashboard/notices" element={<DashboardLayout><Notices /></DashboardLayout>} />
          <Route path="/dashboard/subjects" element={<DashboardLayout><StudentOverview /></DashboardLayout>} />

          {/* Admin Dashboard Routes */}
          <Route path="/admin/dashboard" element={<DashboardLayout><AdminOverview /></DashboardLayout>} />
          <Route path="/admin/notices" element={<DashboardLayout><NoticeManagement /></DashboardLayout>} />
          <Route path="/admin/fees" element={<DashboardLayout><FeeManagement /></DashboardLayout>} />
          <Route path="/admin/students" element={<DashboardLayout><AdminOverview /></DashboardLayout>} />
        </Routes>
      </div>

      {!isDashboard && !isAdmin && !isAuth && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
