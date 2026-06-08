import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const features = [
    {
      title: 'Register Hostel',
      description: 'Add your hostel details to our platform',
      icon: '🏢',
      path: '/hostel/register',
    },
    {
      title: 'My Hostels',
      description: 'Manage your registered hostels',
      icon: '📋',
      path: '/hostel/list?filter=my',
    },
    {
      title: 'All Hostels',
      description: 'Browse all available hostels',
      icon: '🔍',
      path: '/hostel/list',
    },
  ];

  return (
    <div className="dashboard-container">
      <Navbar onLogout={handleLogout} />

      <motion.div
        className="dashboard-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="hero-content">
          <h1>Welcome, {user?.name || 'User'}! 👋</h1>
          <p>Manage your hostel listings and explore available hostels</p>
        </div>
      </motion.div>

      <motion.div
        className="dashboard-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            className="feature-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
            whileHover={{ translateY: -5 }}
            onClick={() => navigate(feature.path)}
          >
            <div className="icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <button className="feature-btn">Go →</button>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="dashboard-stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="stat-card">
          <h4>Total Hostels</h4>
          <p className="stat-value">0</p>
        </div>
        <div className="stat-card">
          <h4>Your Listings</h4>
          <p className="stat-value">0</p>
        </div>
        <div className="stat-card">
          <h4>Total Rooms</h4>
          <p className="stat-value">0</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
