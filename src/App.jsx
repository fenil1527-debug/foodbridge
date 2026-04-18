import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { Loader } from './components/ui/Loader';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Login = lazy(() => import('./pages/Login').then(module => ({ default: module.Login })));
const Signup = lazy(() => import('./pages/Signup').then(module => ({ default: module.Signup })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));

// Dashboards
const DonorDashboard = lazy(() => import('./pages/DonorDashboard').then(m => ({ default: m.DonorDashboard })).catch(() => ({ default: () => <div className="p-8 text-center text-gray-500">Donor Dashboard Error</div> })));
const NGODashboard = lazy(() => import('./pages/NGODashboard').then(m => ({ default: m.NGODashboard })).catch(() => ({ default: () => <div className="p-8 text-center text-gray-500">NGO Dashboard Error</div> })));
const VolunteerDashboard = lazy(() => import('./pages/VolunteerDashboard').then(m => ({ default: m.VolunteerDashboard })).catch(() => ({ default: () => <div className="p-8 text-center text-gray-500">Volunteer Dashboard Error</div> })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then(m => ({ default: m.AdminDashboard })).catch(() => ({ default: () => <div className="p-8 text-center text-gray-500">Admin Dashboard Error</div> })));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <Loader size="xl" text="Loading FoodBridge..." />
  </div>
);

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              {/* Public Routes */}
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              
                {/* Protected Dashboard Routes integrated into Layout */}
                <Route path="/donor-dashboard" element={
                  <ProtectedRoute allowedRoles={['Donor']}>
                    <DonorDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/ngo-dashboard" element={
                  <ProtectedRoute allowedRoles={['NGO']}>
                    <NGODashboard />
                  </ProtectedRoute>
                } />
                <Route path="/volunteer-dashboard" element={
                  <ProtectedRoute allowedRoles={['Volunteer']}>
                    <VolunteerDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin-dashboard" element={
                  <ProtectedRoute allowedRoles={['Admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } />
              </Route>
            </Routes>
          </Suspense>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
