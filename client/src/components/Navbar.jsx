import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = ({ onLogout }) => {
  const navigate = useNavigate();

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="navbar-content">
        <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
          <span className="brand-icon">🏨</span>
          <span className="brand-name">HostelHub</span>
        </div>

        <div className="navbar-links">
          <button className="nav-link" onClick={() => navigate('/hostel/list')}>
            Browse Hostels
          </button>
          <button className="nav-link" onClick={() => navigate('/hostel/register')}>
            Register Hostel
          </button>
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
