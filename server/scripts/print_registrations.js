import pool from '../config/db.js';

async function main() {
  try {
    const res = await pool.query('SELECT id, user_id, name, email, phone_number, hostel_name, created_at FROM registration_form ORDER BY id DESC');
    console.log(JSON.stringify(res.rows, null, 2));
    await pool.end();
  } catch (err) {
    console.error('Error querying registrations:', err.message);
    process.exit(1);
  }
}

main();
