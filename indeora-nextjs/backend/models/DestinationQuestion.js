import db from '../config/database.js';

class DestinationQuestion {
  static async initializeTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS destination_questions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region VARCHAR(255) NOT NULL,
        eyebrow VARCHAR(255),
        title VARCHAR(255),
        q1_title VARCHAR(255),
        q1_desc TEXT,
        q2_title VARCHAR(255),
        q2_desc TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY region_unique (region)
      )
    `;
    await db.execute(query);
  }

  static async getByRegion(region) {
    const query = `SELECT * FROM destination_questions WHERE region = ?`;
    const [rows] = await db.query(query, [region]);
    return rows[0] || null;
  }

  static async saveQuestion(region, questionData) {
    const query = `
      INSERT INTO destination_questions 
      (region, eyebrow, title, q1_title, q1_desc, q2_title, q2_desc)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        eyebrow = VALUES(eyebrow),
        title = VALUES(title),
        q1_title = VALUES(q1_title),
        q1_desc = VALUES(q1_desc),
        q2_title = VALUES(q2_title),
        q2_desc = VALUES(q2_desc)
    `;
    await db.execute(query, [
      region,
      questionData.eyebrow,
      questionData.title,
      questionData.q1_title,
      questionData.q1_desc,
      questionData.q2_title,
      questionData.q2_desc
    ]);
    return true;
  }
}

export default DestinationQuestion;
