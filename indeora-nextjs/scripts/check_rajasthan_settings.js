import pool from '../backend/config/database.js';

async function run() {
  const [rows] = await pool.query("SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE '%rajasthan%'");
  console.log('Settings found:', rows);
  process.exit(0);
}

run().catch(e => {
  console.error(e);
  process.exit(1);
});
