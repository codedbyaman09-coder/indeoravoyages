import db from '../config/database.js';

class DestinationPreparation {
  static async initializeTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS destination_preparations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region VARCHAR(255) NOT NULL,
        eyebrow VARCHAR(255),
        title VARCHAR(255),
        art1_title VARCHAR(255),
        art1_desc1 TEXT,
        art1_desc2 TEXT,
        art1_link_text VARCHAR(255),
        art1_link_url VARCHAR(255),
        art2_title VARCHAR(255),
        art2_desc1 TEXT,
        art2_desc2 TEXT,
        art2_link_text VARCHAR(255),
        art2_link_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY region_unique (region)
      )
    `;
    await db.execute(query);
  }

  static async getByRegion(region) {
    const query = `SELECT * FROM destination_preparations WHERE region = ?`;
    const [rows] = await db.query(query, [region]);
    return rows[0] || null;
  }

  static async savePreparation(region, prepData) {
    // Upsert logic for MySQL
    const query = `
      INSERT INTO destination_preparations 
      (region, eyebrow, title, art1_title, art1_desc1, art1_desc2, art1_link_text, art1_link_url, art2_title, art2_desc1, art2_desc2, art2_link_text, art2_link_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        eyebrow = VALUES(eyebrow),
        title = VALUES(title),
        art1_title = VALUES(art1_title),
        art1_desc1 = VALUES(art1_desc1),
        art1_desc2 = VALUES(art1_desc2),
        art1_link_text = VALUES(art1_link_text),
        art1_link_url = VALUES(art1_link_url),
        art2_title = VALUES(art2_title),
        art2_desc1 = VALUES(art2_desc1),
        art2_desc2 = VALUES(art2_desc2),
        art2_link_text = VALUES(art2_link_text),
        art2_link_url = VALUES(art2_link_url)
    `;
    await db.execute(query, [
      region,
      prepData.eyebrow,
      prepData.title,
      prepData.art1_title,
      prepData.art1_desc1,
      prepData.art1_desc2,
      prepData.art1_link_text,
      prepData.art1_link_url,
      prepData.art2_title,
      prepData.art2_desc1,
      prepData.art2_desc2,
      prepData.art2_link_text,
      prepData.art2_link_url
    ]);
    return true;
  }
}

export default DestinationPreparation;
