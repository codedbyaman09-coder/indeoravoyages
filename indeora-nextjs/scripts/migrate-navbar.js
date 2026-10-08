import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function migrate() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
    database: process.env.DB_NAME || 'indeora_db',
    port: process.env.DB_PORT || 3306,
  });

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS navbar_links (
        id INT AUTO_INCREMENT PRIMARY KEY,
        label VARCHAR(100) NOT NULL,
        url VARCHAR(255) NOT NULL,
        position VARCHAR(20) DEFAULT 'left',
        is_button BOOLEAN DEFAULT FALSE,
        order_index INT DEFAULT 0,
        status VARCHAR(20) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('Navbar links table created');

    // Seed initial data if empty
    const [rows] = await pool.query('SELECT COUNT(*) as count FROM navbar_links');
    if (rows[0].count === 0) {
      await pool.query(`
        INSERT INTO navbar_links (label, url, position, is_button, order_index) VALUES 
        ('Destinations', '/destinations', 'left', false, 1),
        ('Nos voyages', '/voyages', 'left', false, 2),
        ('Inspirations', '/inspirations', 'left', false, 3),
        ('Guide pratique', '/conseils-pratiques', 'right', false, 4),
        ('Notre équipe', '/equipe', 'right', false, 5),
        ('Parlons de votre voyage', '/contact', 'right', true, 6)
      `);
      console.log('Initial navbar links seeded');
    }
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

migrate();
