import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { hostelApi } from '../api/authApi';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import './HostelList.css';

const HostelList = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [searchParams] = useSearchParams();
  const [hostels, setHostels] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    city: '',
    hostelType: '',
    wifi: false,
    parking: false,
    foodAvailable: false,
  });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const fetchHostels = async () => {
    setIsLoading(true);
    try {
      let response;

      if (filters.search) {
        response = await hostelApi.searchHostels(filters.search, page);
      } else {
        response = await hostelApi.getAllHostels(page);
      }

      if (page === 1) {
        setHostels(response.data.data);
      } else {
        setHostels((prev) => [...prev, ...response.data.data]);
      }

      setHasMore(response.data.data.length === 10);
    } catch (error) {
      console.error('Error fetching hostels:', error);
      toast.error('Failed to load hostels');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchHostels();
  }, [filters.search]);

  useEffect(() => {
    if (page > 1) {
      fetchHostels();
    }
  }, [page]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    setFilters({ ...filters, search: e.target.value });
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <div className="hostel-list-container">
      <Navbar onLogout={handleLogout} />

      <motion.div
        className="list-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1>Available Hostels</h1>
        <p>Browse and find the perfect hostel for you</p>
      </motion.div>

      <div className="list-content">
        <motion.div
          className="search-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          <input
            type="text"
            placeholder="Search by name, city, or address..."
            value={filters.search}
            onChange={handleSearch}
          />
          <button className="search-btn">🔍</button>
        </motion.div>

        {isLoading && hostels.length === 0 ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading hostels...</p>
          </div>
        ) : hostels.length === 0 ? (
          <motion.div
            className="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>No hostels found. Try adjusting your search.</p>
          </motion.div>
        ) : (
          <>
            <motion.div
              className="hostels-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
            >
              {hostels.map((hostel) => (
                <motion.div
                  key={hostel.id}
                  className="hostel-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ translateY: -5 }}
                  onClick={() => navigate(`/hostel/${hostel.id}`)}
                >
                  <div className="hostel-image">
                    <img
                      src={hostel.image_path || 'https://via.placeholder.com/300x200?text=Hostel'}
                      alt={hostel.hostel_name}
                    />
                    <div className="hostel-type-badge">{hostel.hostel_type}</div>
                  </div>

                  <div className="hostel-info">
                    <h3>{hostel.hostel_name}</h3>
                    <p className="location">
                      📍 {hostel.city}, {hostel.state}
                    </p>

                    <div className="hostel-meta">
                      <span>🛏️ {hostel.available_rooms} rooms available</span>
                      <span>💰 ₹{hostel.rent_amount}/month</span>
                    </div>

                    <div className="facilities-mini">
                      {hostel.wifi && <span className="facility">📶 WiFi</span>}
                      {hostel.parking && <span className="facility">🚗 Parking</span>}
                      {hostel.food_available && <span className="facility">🍽️ Food</span>}
                      {hostel.cctv && <span className="facility">📹 CCTV</span>}
                    </div>

                    <button className="view-btn">View Details →</button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {hasMore && (
              <motion.button
                className="load-more-btn"
                onClick={handleLoadMore}
                disabled={isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isLoading ? 'Loading...' : 'Load More'}
              </motion.button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HostelList;
