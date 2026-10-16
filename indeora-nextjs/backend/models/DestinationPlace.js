import db from '../config/database.js';

class DestinationPlace {
  static async initializeTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS destination_places (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region VARCHAR(255) NOT NULL,
        place_number VARCHAR(50) NOT NULL,
        place_name VARCHAR(255) NOT NULL,
        description1 TEXT,
        description2 TEXT,
        link_text VARCHAR(255),
        link_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    await db.execute(query);
  }

  static async getByRegion(region) {
    const query = `SELECT * FROM destination_places WHERE region = ? ORDER BY id ASC`;
    const [rows] = await db.query(query, [region]);
    return rows;
  }

  static async savePlaces(region, places) {
    // Delete existing places for this region
    await db.execute(`DELETE FROM destination_places WHERE region = ?`, [region]);
    
    // Insert new places
    for (const place of places) {
      const query = `
        INSERT INTO destination_places (region, place_number, place_name, description1, description2, link_text, link_url)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      await db.execute(query, [
        region, 
        place.place_number !== undefined ? place.place_number : '', 
        place.place_name !== undefined ? place.place_name : '', 
        place.description1 !== undefined ? place.description1 : '', 
        place.description2 !== undefined ? place.description2 : '', 
        place.link_text !== undefined ? place.link_text : '', 
        place.link_url !== undefined ? place.link_url : ''
      ]);
    }
    return true;
  }
}

export default DestinationPlace;
