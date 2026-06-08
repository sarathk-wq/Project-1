-- PostgreSQL Database Schema for Hostel Registration System
-- Database: register_form

-- =====================================================
-- User Login Table (if not exists)
-- =====================================================

CREATE TABLE IF NOT EXISTS user_login (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Hostel Registration Table
-- =====================================================

CREATE TABLE IF NOT EXISTS hostel_registration (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES user_login(id) ON DELETE CASCADE,
  
  -- Hostel Information
  hostel_name VARCHAR(200) NOT NULL,
  hostel_type VARCHAR(50) NOT NULL CHECK (hostel_type IN ('Boys', 'Girls', 'Co-Living')),
  owner_name VARCHAR(100) NOT NULL,
  contact_number VARCHAR(10) NOT NULL,
  email VARCHAR(100) NOT NULL,
  
  -- Location Details
  address TEXT NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  pincode VARCHAR(6) NOT NULL,
  
  -- Accommodation Details
  total_rooms INTEGER NOT NULL,
  available_rooms INTEGER NOT NULL,
  room_type VARCHAR(255) NOT NULL,
  rent_amount NUMERIC(10, 2) NOT NULL,
  security_deposit NUMERIC(10, 2) NOT NULL,
  
  -- Facilities
  wifi BOOLEAN DEFAULT FALSE,
  food_available BOOLEAN DEFAULT FALSE,
  parking BOOLEAN DEFAULT FALSE,
  laundry BOOLEAN DEFAULT FALSE,
  power_backup BOOLEAN DEFAULT FALSE,
  cctv BOOLEAN DEFAULT FALSE,
  security BOOLEAN DEFAULT FALSE,
  
  -- Additional Information
  description TEXT,
  image_path VARCHAR(500),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Indexes for Better Query Performance
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_hostel_user_id ON hostel_registration(user_id);
CREATE INDEX IF NOT EXISTS idx_hostel_city ON hostel_registration(city);
CREATE INDEX IF NOT EXISTS idx_hostel_type ON hostel_registration(hostel_type);
CREATE INDEX IF NOT EXISTS idx_hostel_created_at ON hostel_registration(created_at);
CREATE INDEX IF NOT EXISTS idx_user_email ON user_login(email);

-- =====================================================
-- Triggers for Updated Timestamp
-- =====================================================

CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER user_login_update_timestamp
BEFORE UPDATE ON user_login
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER hostel_registration_update_timestamp
BEFORE UPDATE ON hostel_registration
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- =====================================================
-- Registration Form Table
-- =====================================================

CREATE TABLE IF NOT EXISTS registration_form (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES user_login(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone_number VARCHAR(15) NOT NULL,
  hostel_name VARCHAR(200) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_registration_form_user_id ON registration_form(user_id);
CREATE INDEX IF NOT EXISTS idx_registration_form_created_at ON registration_form(created_at);

CREATE TRIGGER registration_form_update_timestamp
BEFORE UPDATE ON registration_form
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- =====================================================
-- Verify Tables Created
-- =====================================================

-- Run this to verify the schema:
-- SELECT * FROM information_schema.tables WHERE table_schema = 'public';
