import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { hostelApi } from '../api/authApi';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import './HostelForm.css';

const HostelForm = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    hostelName: '',
    hostelType: 'Boys',
    ownerName: '',
    contactNumber: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    totalRooms: '',
    availableRooms: '',
    roomType: 'Single,Double,Triple',
    rentAmount: '',
    securityDeposit: '',
    wifi: false,
    foodAvailable: false,
    parking: false,
    laundry: false,
    powerBackup: false,
    cctv: false,
    security: false,
    description: '',
    imagePath: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.hostelName.trim()) newErrors.hostelName = 'Hostel name is required';
      if (!formData.ownerName.trim()) newErrors.ownerName = 'Owner name is required';
      if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
      if (!/^[0-9]{10}$/.test(formData.contactNumber)) {
        newErrors.contactNumber = 'Contact number must be 10 digits';
      }
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
    }

    if (step === 2) {
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State is required';
      if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
      if (!/^[0-9]{6}$/.test(formData.pincode)) {
        newErrors.pincode = 'Pincode must be 6 digits';
      }
    }

    if (step === 3) {
      if (!formData.totalRooms) newErrors.totalRooms = 'Total rooms is required';
      if (formData.totalRooms < 1) newErrors.totalRooms = 'Must have at least 1 room';
      if (!formData.availableRooms) newErrors.availableRooms = 'Available rooms is required';
      if (!formData.roomType.trim()) newErrors.roomType = 'Room type is required';
      if (!formData.rentAmount) newErrors.rentAmount = 'Rent amount is required';
      if (formData.rentAmount < 0) newErrors.rentAmount = 'Rent amount cannot be negative';
      if (!formData.securityDeposit) newErrors.securityDeposit = 'Security deposit is required';
      if (formData.securityDeposit < 0) newErrors.securityDeposit = 'Cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    try {
      await hostelApi.registerHostel(formData);
      toast.success('Hostel registered successfully!');
      navigate('/hostel/list');
    } catch (error) {
      const message = error.response?.data?.message || 'Error registering hostel';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const stepHeaders = [
    { number: 1, title: 'Basic Info' },
    { number: 2, title: 'Location' },
    { number: 3, title: 'Rooms & Pricing' },
    { number: 4, title: 'Facilities & Details' },
  ];

  return (
    <div className="hostel-form-container">
      <Navbar onLogout={handleLogout} />

      <motion.div
        className="form-wrapper"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="steps-indicator">
          {stepHeaders.map((step) => (
            <motion.div
              key={step.number}
              className={`step ${step.number === currentStep ? 'active' : ''} ${
                step.number < currentStep ? 'completed' : ''
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: step.number * 0.1 }}
            >
              <div className="step-number">{step.number}</div>
              <div className="step-title">{step.title}</div>
            </motion.div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <motion.div
              className="form-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Hostel Basic Information</h2>

              <div className="form-row">
                <div className="form-group">
                  <label>Hostel Name *</label>
                  <input
                    type="text"
                    name="hostelName"
                    value={formData.hostelName}
                    onChange={handleChange}
                    placeholder="Enter hostel name"
                  />
                  {errors.hostelName && <span className="error">{errors.hostelName}</span>}
                </div>

                <div className="form-group">
                  <label>Hostel Type *</label>
                  <select name="hostelType" value={formData.hostelType} onChange={handleChange}>
                    <option value="Boys">Boys</option>
                    <option value="Girls">Girls</option>
                    <option value="Co-Living">Co-Living</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Owner Name *</label>
                  <input
                    type="text"
                    name="ownerName"
                    value={formData.ownerName}
                    onChange={handleChange}
                    placeholder="Enter owner name"
                  />
                  {errors.ownerName && <span className="error">{errors.ownerName}</span>}
                </div>

                <div className="form-group">
                  <label>Contact Number *</label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="10-digit contact number"
                    maxLength="10"
                  />
                  {errors.contactNumber && <span className="error">{errors.contactNumber}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                  />
                  {errors.email && <span className="error">{errors.email}</span>}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Location */}
          {currentStep === 2 && (
            <motion.div
              className="form-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Location Details</h2>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter complete address"
                    rows="3"
                  ></textarea>
                  {errors.address && <span className="error">{errors.address}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                  />
                  {errors.city && <span className="error">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                  />
                  {errors.state && <span className="error">{errors.state}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit pincode"
                    maxLength="6"
                  />
                  {errors.pincode && <span className="error">{errors.pincode}</span>}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Rooms & Pricing */}
          {currentStep === 3 && (
            <motion.div
              className="form-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Accommodation Details</h2>

              <div className="form-row">
                <div className="form-group">
                  <label>Total Rooms *</label>
                  <input
                    type="number"
                    name="totalRooms"
                    value={formData.totalRooms}
                    onChange={handleChange}
                    placeholder="Enter total rooms"
                    min="1"
                  />
                  {errors.totalRooms && <span className="error">{errors.totalRooms}</span>}
                </div>

                <div className="form-group">
                  <label>Available Rooms *</label>
                  <input
                    type="number"
                    name="availableRooms"
                    value={formData.availableRooms}
                    onChange={handleChange}
                    placeholder="Enter available rooms"
                    min="0"
                  />
                  {errors.availableRooms && <span className="error">{errors.availableRooms}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>Room Types (comma-separated) *</label>
                  <input
                    type="text"
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    placeholder="e.g., Single, Double, Triple"
                  />
                  {errors.roomType && <span className="error">{errors.roomType}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Rent Amount (per month) *</label>
                  <input
                    type="number"
                    name="rentAmount"
                    value={formData.rentAmount}
                    onChange={handleChange}
                    placeholder="Enter rent amount"
                    min="0"
                  />
                  {errors.rentAmount && <span className="error">{errors.rentAmount}</span>}
                </div>

                <div className="form-group">
                  <label>Security Deposit *</label>
                  <input
                    type="number"
                    name="securityDeposit"
                    value={formData.securityDeposit}
                    onChange={handleChange}
                    placeholder="Enter security deposit"
                    min="0"
                  />
                  {errors.securityDeposit && <span className="error">{errors.securityDeposit}</span>}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Facilities & Description */}
          {currentStep === 4 && (
            <motion.div
              className="form-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2>Facilities & Additional Information</h2>

              <div className="facilities-grid">
                {[
                  { name: 'wifi', label: 'WiFi' },
                  { name: 'foodAvailable', label: 'Food Available' },
                  { name: 'parking', label: 'Parking' },
                  { name: 'laundry', label: 'Laundry' },
                  { name: 'powerBackup', label: 'Power Backup' },
                  { name: 'cctv', label: 'CCTV' },
                  { name: 'security', label: '24/7 Security' },
                ].map((facility) => (
                  <label key={facility.name} className="checkbox-label">
                    <input
                      type="checkbox"
                      name={facility.name}
                      checked={formData[facility.name]}
                      onChange={handleChange}
                    />
                    <span>{facility.label}</span>
                  </label>
                ))}
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your hostel..."
                    rows="5"
                  ></textarea>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>Image URL</label>
                  <input
                    type="text"
                    name="imagePath"
                    value={formData.imagePath}
                    onChange={handleChange}
                    placeholder="Enter image URL (optional)"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="form-buttons">
            {currentStep > 1 && (
              <motion.button
                type="button"
                onClick={handlePrevious}
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ← Previous
              </motion.button>
            )}

            {currentStep < 4 ? (
              <motion.button
                type="button"
                onClick={handleNext}
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Next →
              </motion.button>
            ) : (
              <motion.button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Registering...
                  </>
                ) : (
                  'Register Hostel'
                )}
              </motion.button>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default HostelForm;
