import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Public Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Dashboard Layout
import DashboardLayout from './layouts/DashboardLayout';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Admissions from './pages/Admissions';

// Auth Pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import Students from './pages/admin/Students';
import Applications from './pages/admin/Applications';
import Messages from './pages/admin/Messages';
import Payments from './pages/admin/Payments';
import Tours from './pages/admin/Tours';
import Activities from './pages/admin/Activities';


// User Pages
import UserDashboard from './pages/user/Dashboard';
import DailyReports from './pages/user/DailyReports';
import Settings from './pages/user/Settings';

// Wrapper for Public Pages to include Navbar/Footer
const PublicLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen bg-white">
    <Navbar />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <Router>
      <DataProvider>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
            <Route path="/programs" element={<PublicLayout><Programs /></PublicLayout>} />
            <Route path="/gallery" element={<PublicLayout><Gallery /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
            <Route path="/admissions" element={<PublicLayout><Admissions /></PublicLayout>} />

            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<DashboardLayout role="admin" />}>
                <Route index element={<AdminDashboard />} />
                <Route path="students" element={<Students />} />
                <Route path="applications" element={<Applications />} />
                <Route path="messages" element={<Messages />} />
                <Route path="payments" element={<Payments />} />
                <Route path="tours" element={<Tours />} />
                <Route path="activities" element={<Activities />} />

              </Route>
            </Route>

            {/* User Routes */}
            <Route element={<ProtectedRoute allowedRoles={['user']} />}>
              <Route path="/dashboard" element={<DashboardLayout role="user" />}>
                <Route index element={<UserDashboard />} />
                <Route path="reports" element={<DailyReports />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Route>

          </Routes>
        </AuthProvider>
      </DataProvider>
    </Router>
  );
}

export default App;
