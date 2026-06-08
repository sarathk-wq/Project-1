import pool from '../config/db.js';

async function main() {
  try {
    const res = await pool.query(
      `SELECT table_name FROM information_schema.tables WHERE table_schema='public' ORDER BY table_name`
    );
    console.log('Public tables:');
    res.rows.forEach((r) => console.log('-', r.table_name));
    await pool.end();
  } catch (err) {
    console.error('Error listing tables:', err.message);
    process.exit(1);
  }
}

main();
