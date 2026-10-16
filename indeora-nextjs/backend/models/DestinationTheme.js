import db from '../config/database.js';

class DestinationTheme {
  static async initializeTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS destination_themes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region VARCHAR(255) NOT NULL,
        theme_id VARCHAR(50) NOT NULL,
        eyebrow VARCHAR(255),
        title VARCHAR(255),
        desc1 TEXT,
        desc2 TEXT,
        link_text VARCHAR(255),
        link_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY region_theme (region, theme_id)
      )
    `;
    await db.execute(query);
  }

  static async getByRegion(region) {
    const query = `SELECT * FROM destination_themes WHERE region = ? ORDER BY id ASC`;
    const [rows] = await db.query(query, [region]);
    return rows;
  }

  static async saveThemes(region, themes) {
    // Delete existing themes for this region
    await db.execute(`DELETE FROM destination_themes WHERE region = ?`, [region]);
    
    // Insert new themes
    for (const theme of themes) {
      const query = `
        INSERT INTO destination_themes (region, theme_id, eyebrow, title, desc1, desc2, link_text, link_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      await db.execute(query, [
        region, 
        theme.theme_id, 
        theme.eyebrow, 
        theme.title, 
        theme.desc1, 
        theme.desc2, 
        theme.link_text, 
        theme.link_url
      ]);
    }
    return true;
  }
}

export default DestinationTheme;
