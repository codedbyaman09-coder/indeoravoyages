import db from '../config/database.js';

class DestinationCta {
  static async initializeTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS destination_ctas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region VARCHAR(255) NOT NULL,
        eyebrow VARCHAR(255),
        title VARCHAR(255),
        description TEXT,
        button_text VARCHAR(255),
        button_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY region_unique (region)
      )
    `;
    await db.execute(query);
  }

  static async getByRegion(region) {
    const query = `SELECT * FROM destination_ctas WHERE region = ?`;
    const [rows] = await db.query(query, [region]);
    return rows[0] || null;
  }

  static async saveCta(region, ctaData) {
    const query = `
      INSERT INTO destination_ctas 
      (region, eyebrow, title, description, button_text, button_url)
      VALUES (?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        eyebrow = VALUES(eyebrow),
        title = VALUES(title),
        description = VALUES(description),
        button_text = VALUES(button_text),
        button_url = VALUES(button_url)
    `;
    await db.execute(query, [
      region,
      ctaData.eyebrow,
      ctaData.title,
      ctaData.description,
      ctaData.button_text,
      ctaData.button_url
    ]);
    return true;
  }
}

export default DestinationCta;
