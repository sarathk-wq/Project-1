import pool from '../config/db.js';
import bcryptjs from 'bcryptjs';

// Get user by email
export const getUserByEmail = async (email) => {
  try {
    const result = await pool.query('SELECT * FROM user_login WHERE email = $1', [email]);
    return result.rows[0];
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

// Get user by ID
export const getUserById = async (id) => {
  try {
    const result = await pool.query('SELECT id, name, email, created_at FROM user_login WHERE id = $1', [id]);
    return result.rows[0];
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    throw error;
  }
};

// Create new user
export const createUser = async (name, email, password) => {
  try {
    const hashedPassword = await bcryptjs.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO user_login (name, email, password, created_at) VALUES ($1, $2, $3, NOW()) RETURNING id, name, email, created_at',
      [name, email, hashedPassword]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

// Verify password
export const verifyPassword = async (plainPassword, hashedPassword) => {
  try {
    return await bcryptjs.compare(plainPassword, hashedPassword);
  } catch (error) {
    console.error('Error verifying password:', error);
    throw error;
  }
};

// Update user
export const updateUser = async (id, name, email) => {
  try {
    const result = await pool.query(
      'UPDATE user_login SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email, created_at',
      [name, email, id]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};
