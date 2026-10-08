import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

export default class Admin {
  static async findByEmail(email) {
    const [rows] = await pool.execute('SELECT * FROM admins WHERE email = ? LIMIT 1', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.execute('SELECT id, name, email, role, status, created_at, updated_at FROM admins WHERE id = ? LIMIT 1', [id]);
    return rows[0];
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}
