import pool from '../config/db.js';

export const createRegistration = async ({ userId, name, email, phoneNumber, hostelName }) => {
  try {
    const result = await pool.query(
      `INSERT INTO registration_form (user_id, name, email, phone_number, hostel_name, created_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       RETURNING *`,
      [userId, name, email, phoneNumber, hostelName]
    );

    return result.rows[0];
  } catch (error) {
    console.error('Error creating registration:', error);
    throw error;
  }
};
