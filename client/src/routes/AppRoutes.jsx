import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import RegistrationForm from '../pages/RegistrationForm';
import ThankYou from '../pages/ThankYou';
import Dashboard from '../pages/Dashboard';
import HostelForm from '../pages/HostelForm';
import HostelList from '../pages/HostelList';
import HostelDetails from '../pages/HostelDetails';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/registration-form"
          element={
            <ProtectedRoute>
              <RegistrationForm />
            </ProtectedRoute>
          }
        />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hostel/register"
          element={
            <ProtectedRoute>
              <HostelForm />
            </ProtectedRoute>
          }
        />
        <Route path="/hostel/list" element={<HostelList />} />
        <Route path="/hostel/:id" element={<HostelDetails />} />

        {/* Default route renders Login directly */}
        <Route path="/" element={<Login />} />
        {/* Catch-all redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
