import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout.jsx';
import DashboardLayout from './components/layout/DashboardLayout.jsx';
import ProtectedRoute from './components/routing/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import PropertyDetail from './pages/PropertyDetail.jsx';
import Auth from './pages/Auth.jsx';
import MyListings from './pages/MyListings.jsx';
import PropertyForm from './pages/PropertyForm.jsx';
import Settings from './pages/Settings.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      {/* Public marketplace */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/properties/:id" element={<PropertyDetail />} />
      </Route>

      {/* Auth terminal (no chrome) */}
      <Route path="/auth" element={<Auth />} />

      {/* Protected dashboard area */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<MyListings />} />
        <Route path="/dashboard/new" element={<PropertyForm />} />
        <Route path="/dashboard/edit/:id" element={<PropertyForm />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
