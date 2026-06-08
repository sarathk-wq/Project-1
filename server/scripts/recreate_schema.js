import fs from 'fs';
import pool from '../config/db.js';

async function main() {
  try {
    console.log('Dropping existing tables (if any)...');
    await pool.query('DROP TABLE IF EXISTS registration_form CASCADE');
    await pool.query('DROP TABLE IF EXISTS hostel_registration CASCADE');
    await pool.query('DROP TABLE IF EXISTS user_login CASCADE');

    console.log('Applying schema.sql...');
    const sql = fs.readFileSync('schema.sql', 'utf8');
    await pool.query(sql);

    console.log('Schema applied successfully');
    await pool.end();
  } catch (err) {
    console.error('Error applying schema:', err.message);
    process.exit(1);
  }
}

main();
