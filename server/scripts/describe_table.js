import pool from '../config/db.js';

const table = process.argv[2] || 'user_login';

async function main() {
  try {
    console.log('DB_HOST=', process.env.DB_HOST);
    console.log('DB_USER=', process.env.DB_USER);
    console.log('DB_NAME=', process.env.DB_NAME);
    console.log('DB_PASSWORD type:', typeof process.env.DB_PASSWORD);
    console.log('DB_PASSWORD present:', !!process.env.DB_PASSWORD);
    const res = await pool.query(
      `SELECT column_name, data_type FROM information_schema.columns WHERE table_name = $1 ORDER BY ordinal_position`,
      [table]
    );
    console.log(`Columns for table '${table}':`);
    res.rows.forEach((r) => console.log(r.column_name, '-', r.data_type));
    await pool.end();
  } catch (err) {
    console.error('Error describing table:', err.message);
    process.exit(1);
  }
}

main();
