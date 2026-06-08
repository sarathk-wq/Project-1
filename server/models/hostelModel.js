import pool from '../config/db.js';

// Create hostel registration
export const createHostelRegistration = async (hostelData) => {
  const {
    userId,
    hostelName,
    hostelType,
    ownerName,
    contactNumber,
    email,
    address,
    city,
    state,
    pincode,
    totalRooms,
    availableRooms,
    roomType,
    rentAmount,
    securityDeposit,
    wifi,
    foodAvailable,
    parking,
    laundry,
    powerBackup,
    cctv,
    security,
    description,
    imagePath,
  } = hostelData;

  try {
    const result = await pool.query(
      `INSERT INTO hostel_registration 
       (user_id, hostel_name, hostel_type, owner_name, contact_number, email, address, city, state, pincode, 
        total_rooms, available_rooms, room_type, rent_amount, security_deposit, wifi, food_available, parking, 
        laundry, power_backup, cctv, security, description, image_path, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, NOW())
       RETURNING *`,
      [
        userId,
        hostelName,
        hostelType,
        ownerName,
        contactNumber,
        email,
        address,
        city,
        state,
        pincode,
        totalRooms,
        availableRooms,
        roomType,
        rentAmount,
        securityDeposit,
        wifi,
        foodAvailable,
        parking,
        laundry,
        powerBackup,
        cctv,
        security,
        description,
        imagePath,
      ]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error creating hostel registration:', error);
    throw error;
  }
};

// Get all hostels
export const getAllHostels = async (limit = 10, offset = 0) => {
  try {
    const result = await pool.query(
      'SELECT * FROM hostel_registration ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  } catch (error) {
    console.error('Error fetching hostels:', error);
    throw error;
  }
};

// Get hostel by ID
export const getHostelById = async (id) => {
  try {
    const result = await pool.query('SELECT * FROM hostel_registration WHERE id = $1', [id]);
    return result.rows[0];
  } catch (error) {
    console.error('Error fetching hostel by ID:', error);
    throw error;
  }
};

// Get hostels by user
export const getHostelsByUser = async (userId) => {
  try {
    const result = await pool.query('SELECT * FROM hostel_registration WHERE user_id = $1 ORDER BY created_at DESC', [userId]);
    return result.rows;
  } catch (error) {
    console.error('Error fetching user hostels:', error);
    throw error;
  }
};

// Update hostel
export const updateHostel = async (id, hostelData) => {
  const {
    hostelName,
    hostelType,
    ownerName,
    contactNumber,
    email,
    address,
    city,
    state,
    pincode,
    totalRooms,
    availableRooms,
    roomType,
    rentAmount,
    securityDeposit,
    wifi,
    foodAvailable,
    parking,
    laundry,
    powerBackup,
    cctv,
    security,
    description,
    imagePath,
  } = hostelData;

  try {
    const result = await pool.query(
      `UPDATE hostel_registration 
       SET hostel_name = $1, hostel_type = $2, owner_name = $3, contact_number = $4, email = $5, 
           address = $6, city = $7, state = $8, pincode = $9, total_rooms = $10, available_rooms = $11,
           room_type = $12, rent_amount = $13, security_deposit = $14, wifi = $15, food_available = $16,
           parking = $17, laundry = $18, power_backup = $19, cctv = $20, security = $21, 
           description = $22, image_path = $23
       WHERE id = $24 RETURNING *`,
      [
        hostelName,
        hostelType,
        ownerName,
        contactNumber,
        email,
        address,
        city,
        state,
        pincode,
        totalRooms,
        availableRooms,
        roomType,
        rentAmount,
        securityDeposit,
        wifi,
        foodAvailable,
        parking,
        laundry,
        powerBackup,
        cctv,
        security,
        description,
        imagePath,
        id,
      ]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error updating hostel:', error);
    throw error;
  }
};

// Delete hostel
export const deleteHostel = async (id) => {
  try {
    const result = await pool.query('DELETE FROM hostel_registration WHERE id = $1 RETURNING id', [id]);
    return result.rows[0];
  } catch (error) {
    console.error('Error deleting hostel:', error);
    throw error;
  }
};

// Get total hostel count
export const getTotalHostelCount = async () => {
  try {
    const result = await pool.query('SELECT COUNT(*) as count FROM hostel_registration');
    return parseInt(result.rows[0].count);
  } catch (error) {
    console.error('Error getting hostel count:', error);
    throw error;
  }
};

// Search hostels
export const searchHostels = async (query, limit = 10, offset = 0) => {
  try {
    const result = await pool.query(
      `SELECT * FROM hostel_registration 
       WHERE hostel_name ILIKE $1 OR city ILIKE $1 OR address ILIKE $1 
       ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
      [`%${query}%`, limit, offset]
    );
    return result.rows;
  } catch (error) {
    console.error('Error searching hostels:', error);
    throw error;
  }
};

// Filter hostels by criteria
export const filterHostels = async (filters, limit = 10, offset = 0) => {
  let query = 'SELECT * FROM hostel_registration WHERE 1=1';
  const params = [];
  let paramIndex = 1;

  if (filters.city) {
    query += ` AND city ILIKE $${paramIndex}`;
    params.push(`%${filters.city}%`);
    paramIndex++;
  }

  if (filters.hostelType) {
    query += ` AND hostel_type = $${paramIndex}`;
    params.push(filters.hostelType);
    paramIndex++;
  }

  if (filters.minRent || filters.maxRent) {
    if (filters.minRent) {
      query += ` AND rent_amount >= $${paramIndex}`;
      params.push(filters.minRent);
      paramIndex++;
    }
    if (filters.maxRent) {
      query += ` AND rent_amount <= $${paramIndex}`;
      params.push(filters.maxRent);
      paramIndex++;
    }
  }

  if (filters.wifi === true) {
    query += ` AND wifi = true`;
  }

  if (filters.parking === true) {
    query += ` AND parking = true`;
  }

  if (filters.foodAvailable === true) {
    query += ` AND food_available = true`;
  }

  query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
  params.push(limit, offset);

  try {
    const result = await pool.query(query, params);
    return result.rows;
  } catch (error) {
    console.error('Error filtering hostels:', error);
    throw error;
  }
};
