import pool from '../config/database.js';

export default class Setting {
  static async getAll() {
    const [rows] = await pool.execute('SELECT setting_key, setting_value FROM settings');
    const result = {};
    rows.forEach((r) => {
      result[r.setting_key] = r.setting_value;
    });
    return result;
  }

  static async getByKey(key) {
    const [rows] = await pool.execute('SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1', [key]);
    return rows.length ? rows[0].setting_value : null;
  }

  static async update(key, value) {
    const val = typeof value === 'object' && value !== null ? JSON.stringify(value) : value;
    const [result] = await pool.execute(
      'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
      [key, val, val]
    );
    return result.affectedRows > 0;
  }
}
