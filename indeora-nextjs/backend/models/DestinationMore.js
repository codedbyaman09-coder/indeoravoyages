import db from '../config/database.js';

class DestinationMore {
  static async initializeTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS destination_mores (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region VARCHAR(255) NOT NULL,
        eyebrow VARCHAR(255),
        title VARCHAR(255),
        nav1_text VARCHAR(255),
        nav1_url VARCHAR(255),
        nav2_text VARCHAR(255),
        nav2_url VARCHAR(255),
        nav3_text VARCHAR(255),
        nav3_url VARCHAR(255),
        description TEXT,
        source1_text VARCHAR(255),
        source1_url VARCHAR(255),
        source2_text VARCHAR(255),
        source2_url VARCHAR(255),
        source3_text VARCHAR(255),
        source3_url VARCHAR(255),
        source4_text VARCHAR(255),
        source4_url VARCHAR(255),
        source5_text VARCHAR(255),
        source5_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY region_unique (region)
      )
    `;
    await db.execute(query);
  }

  static async getByRegion(region) {
    const query = `SELECT * FROM destination_mores WHERE region = ?`;
    const [rows] = await db.query(query, [region]);
    return rows[0] || null;
  }

  static async saveMore(region, moreData) {
    const query = `
      INSERT INTO destination_mores 
      (region, eyebrow, title, nav1_text, nav1_url, nav2_text, nav2_url, nav3_text, nav3_url, description, source1_text, source1_url, source2_text, source2_url, source3_text, source3_url, source4_text, source4_url, source5_text, source5_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        eyebrow = VALUES(eyebrow),
        title = VALUES(title),
        nav1_text = VALUES(nav1_text),
        nav1_url = VALUES(nav1_url),
        nav2_text = VALUES(nav2_text),
        nav2_url = VALUES(nav2_url),
        nav3_text = VALUES(nav3_text),
        nav3_url = VALUES(nav3_url),
        description = VALUES(description),
        source1_text = VALUES(source1_text),
        source1_url = VALUES(source1_url),
        source2_text = VALUES(source2_text),
        source2_url = VALUES(source2_url),
        source3_text = VALUES(source3_text),
        source3_url = VALUES(source3_url),
        source4_text = VALUES(source4_text),
        source4_url = VALUES(source4_url),
        source5_text = VALUES(source5_text),
        source5_url = VALUES(source5_url)
    `;
    await db.execute(query, [
      region,
      moreData.eyebrow,
      moreData.title,
      moreData.nav1_text,
      moreData.nav1_url,
      moreData.nav2_text,
      moreData.nav2_url,
      moreData.nav3_text,
      moreData.nav3_url,
      moreData.description,
      moreData.source1_text,
      moreData.source1_url,
      moreData.source2_text,
      moreData.source2_url,
      moreData.source3_text,
      moreData.source3_url,
      moreData.source4_text,
      moreData.source4_url,
      moreData.source5_text,
      moreData.source5_url
    ]);
    return true;
  }
}

export default DestinationMore;
