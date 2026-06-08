import pool from '../config/db.js';

async function main() {
  try {
    const res = await pool.query(`
      SELECT a.attnum, a.attname
      FROM pg_class c
      JOIN pg_namespace n ON c.relnamespace = n.oid
      JOIN pg_attribute a ON a.attrelid = c.oid
      WHERE c.relname = 'user_login' AND a.attnum > 0 AND NOT a.attisdropped
      ORDER BY a.attnum;
    `);
    console.log(JSON.stringify(res.rows, null, 2));
    await pool.end();
  } catch (err) {
    console.error('Error querying pg_catalog:', err.message);
    process.exit(1);
  }
}

main();
