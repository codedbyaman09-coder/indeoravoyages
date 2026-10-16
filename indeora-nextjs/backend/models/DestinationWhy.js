import db from '../config/database.js';

class DestinationWhy {
  static async initializeTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS destination_whys (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region VARCHAR(255) NOT NULL,
        eyebrow VARCHAR(255),
        title_start VARCHAR(255),
        title_em VARCHAR(255),
        link_text VARCHAR(255),
        link_url VARCHAR(255),
        box1_title VARCHAR(255),
        box1_desc TEXT,
        box1_img VARCHAR(255),
        box2_title VARCHAR(255),
        box2_desc TEXT,
        box2_img VARCHAR(255),
        box3_title VARCHAR(255),
        box3_desc TEXT,
        box3_img VARCHAR(255),
        box4_title VARCHAR(255),
        box4_desc TEXT,
        box4_img VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY region_unique (region)
      )
    `;
    await db.execute(query);
  }

  static async getByRegion(region) {
    const query = `SELECT * FROM destination_whys WHERE region = ?`;
    const [rows] = await db.query(query, [region]);
    return rows[0] || null;
  }

  static async saveWhy(region, whyData) {
    const query = `
      INSERT INTO destination_whys 
      (region, eyebrow, title_start, title_em, link_text, link_url, box1_title, box1_desc, box1_img, box2_title, box2_desc, box2_img, box3_title, box3_desc, box3_img, box4_title, box4_desc, box4_img)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        eyebrow = VALUES(eyebrow),
        title_start = VALUES(title_start),
        title_em = VALUES(title_em),
        link_text = VALUES(link_text),
        link_url = VALUES(link_url),
        box1_title = VALUES(box1_title),
        box1_desc = VALUES(box1_desc),
        box1_img = VALUES(box1_img),
        box2_title = VALUES(box2_title),
        box2_desc = VALUES(box2_desc),
        box2_img = VALUES(box2_img),
        box3_title = VALUES(box3_title),
        box3_desc = VALUES(box3_desc),
        box3_img = VALUES(box3_img),
        box4_title = VALUES(box4_title),
        box4_desc = VALUES(box4_desc),
        box4_img = VALUES(box4_img)
    `;
    await db.execute(query, [
      region,
      whyData.eyebrow,
      whyData.title_start,
      whyData.title_em,
      whyData.link_text,
      whyData.link_url,
      whyData.box1_title,
      whyData.box1_desc,
      whyData.box1_img,
      whyData.box2_title,
      whyData.box2_desc,
      whyData.box2_img,
      whyData.box3_title,
      whyData.box3_desc,
      whyData.box3_img,
      whyData.box4_title,
      whyData.box4_desc,
      whyData.box4_img
    ]);
    return true;
  }
}

export default DestinationWhy;
