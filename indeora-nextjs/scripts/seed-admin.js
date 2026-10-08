import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

async function seedAdmin() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
    port: process.env.DB_PORT || 3306,
  });

  try {
    console.log('Connecting to database...');
    const dbName = process.env.DB_NAME || 'indeora_db';
    
    // Create database if not exists
    await pool.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
    await pool.query(`USE \`${dbName}\``);
    
    // Create table if not exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'admin',
        status VARCHAR(20) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('Table `admins` checked/created.');

    const email = 'admin@example.com';
    const plainPassword = 'Admin@12345';

    // Check if admin already exists
    const [rows] = await pool.query('SELECT * FROM admins WHERE email = ?', [email]);
    if (rows.length > 0) {
      console.log('Admin already exists.');
    } else {
      const hashedPassword = await bcrypt.hash(plainPassword, 10);
      await pool.query(
        'INSERT INTO admins (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)',
        ['Admin', email, hashedPassword, 'admin', 'active']
      );
      console.log('Default admin seeded successfully.');
    }
  } catch (error) {
    console.error('Error seeding admin:', error);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

seedAdmin();
