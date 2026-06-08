import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { hostelApi } from '../api/authApi';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import './HostelDetails.css';

const HostelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [hostel, setHostel] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHostel = async () => {
      try {
        const response = await hostelApi.getHostelById(id);
        setHostel(response.data.hostel);
      } catch (error) {
        console.error('Error fetching hostel:', error);
        toast.error('Failed to load hostel details');
        navigate('/hostel/list');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHostel();
  }, [id, navigate]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (isLoading) {
    return (
      <div className="hostel-details-container">
        <Navbar onLogout={handleLogout} />
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading hostel details...</p>
        </div>
      </div>
    );
  }

  if (!hostel) {
    return (
      <div className="hostel-details-container">
        <Navbar onLogout={handleLogout} />
        <div className="error">
          <p>Hostel not found</p>
          <button onClick={() => navigate('/hostel/list')}>Back to Hostels</button>
        </div>
      </div>
    );
  }

  const facilities = [
    { name: 'WiFi', icon: '📶', available: hostel.wifi },
    { name: 'Food Available', icon: '🍽️', available: hostel.food_available },
    { name: 'Parking', icon: '🚗', available: hostel.parking },
    { name: 'Laundry', icon: '🧺', available: hostel.laundry },
    { name: 'Power Backup', icon: '🔋', available: hostel.power_backup },
    { name: 'CCTV', icon: '📹', available: hostel.cctv },
    { name: '24/7 Security', icon: '🔒', available: hostel.security },
  ];

  return (
    <div className="hostel-details-container">
      <Navbar onLogout={handleLogout} />

      <motion.div
        className="details-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Image Section */}
        <motion.div
          className="image-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <img
            src={hostel.image_path || 'https://via.placeholder.com/800x400?text=Hostel'}
            alt={hostel.hostel_name}
          />
          <div className="type-badge">{hostel.hostel_type}</div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          className="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <div className="header-section">
            <h1>{hostel.hostel_name}</h1>
            <p className="location">📍 {hostel.address}</p>
            <p className="location-detail">
              {hostel.city}, {hostel.state} - {hostel.pincode}
            </p>
          </div>

          {/* Quick Info */}
          <motion.div
            className="quick-info"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="info-card">
              <span className="info-label">Rent per Month</span>
              <span className="info-value">₹{hostel.rent_amount}</span>
            </div>
            <div className="info-card">
              <span className="info-label">Security Deposit</span>
              <span className="info-value">₹{hostel.security_deposit}</span>
            </div>
            <div className="info-card">
              <span className="info-label">Available Rooms</span>
              <span className="info-value">{hostel.available_rooms}</span>
            </div>
            <div className="info-card">
              <span className="info-label">Total Rooms</span>
              <span className="info-value">{hostel.total_rooms}</span>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <h2>Contact Information</h2>
            <div className="contact-info">
              <p>
                <strong>Owner:</strong> {hostel.owner_name}
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${hostel.email}`}>{hostel.email}</a>
              </p>
              <p>
                <strong>Phone:</strong>{' '}
                <a href={`tel:${hostel.contact_number}`}>{hostel.contact_number}</a>
              </p>
            </div>
          </motion.div>

          {/* Room Details */}
          <motion.div
            className="section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2>Room Details</h2>
            <p>
              <strong>Room Types:</strong> {hostel.room_type}
            </p>
          </motion.div>

          {/* Facilities */}
          <motion.div
            className="section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <h2>Facilities</h2>
            <div className="facilities-grid">
              {facilities.map((facility) => (
                <motion.div
                  key={facility.name}
                  className={`facility-item ${facility.available ? 'available' : 'unavailable'}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <span className="facility-icon">{facility.icon}</span>
                  <span className="facility-name">{facility.name}</span>
                  <span className="facility-status">
                    {facility.available ? '✓' : '✗'}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Description */}
          {hostel.description && (
            <motion.div
              className="section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h2>About This Hostel</h2>
              <p className="description">{hostel.description}</p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div
            className="action-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Hostel
            </motion.button>
            <motion.button
              className="btn btn-secondary"
              onClick={() => navigate('/hostel/list')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Back to List
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HostelDetails;
