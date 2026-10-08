import pool from '../config/database.js';

export default class NavbarLink {
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM navbar_links ORDER BY order_index ASC');
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute('SELECT * FROM navbar_links WHERE id = ? LIMIT 1', [id]);
    return rows[0];
  }

  static async create(data) {
    const { label, url, position = 'left', is_button = false, order_index = 0, status = 'active', category = null } = data;
    const [result] = await pool.execute(
      'INSERT INTO navbar_links (label, url, position, is_button, order_index, status, category) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [label, url, position, is_button, order_index, status, category]
    );
    return result.insertId;
  }

  static async update(id, data) {
    const { label, url, position, is_button, order_index, status, category = null } = data;
    const [result] = await pool.execute(
      'UPDATE navbar_links SET label = ?, url = ?, position = ?, is_button = ?, order_index = ?, status = ?, category = ? WHERE id = ?',
      [label, url, position, is_button, order_index, status, category, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.execute('DELETE FROM navbar_links WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}
