import pool from '../config/db.js';

async function main() {
  try {
    const res = await pool.query('SELECT * FROM user_login LIMIT 1');
    console.log('Rows returned:', res.rowCount);
    if (res.rowCount > 0) {
      console.log('Columns:', Object.keys(res.rows[0]));
      console.log(res.rows[0]);
    }
    await pool.end();
  } catch (err) {
    console.error('Error selecting user:', err.message);
    process.exit(1);
  }
}

main();
