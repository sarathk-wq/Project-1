import { useNavigate } from 'react-router-dom';
import './RegistrationForm.css';

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <div className="registration-container">
      <div className="registration-card">
        <h1>Thank You!</h1>
        <p className="subtitle">Your registration details have been successfully submitted.</p>
        <button className="submit-btn" type="button" onClick={() => navigate('/login')}>
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ThankYou;
