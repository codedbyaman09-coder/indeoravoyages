import db from '../config/database.js';

class DestinationGuide {
  static async getByRegion(region) {
    try {
      const key = `page_${region}_guide`;
      const [rows] = await db.query('SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1', [key]);
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (err) {
      console.error(`Error in DestinationGuide.getByRegion for ${region}:`, err);
      return null;
    }
  }

  static async saveGuide(region, guideData) {
    try {
      const key = `page_${region}_guide`;
      const val = typeof guideData === 'object' && guideData !== null ? JSON.stringify(guideData) : guideData;
      await db.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (err) {
      console.error(`Error in DestinationGuide.saveGuide for ${region}:`, err);
      throw err;
    }
  }

  static async getHeroByRegion(region) {
    try {
      const key = `page_${region}_hero`;
      const [rows] = await db.query('SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1', [key]);
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (err) {
      console.error(`Error in DestinationGuide.getHeroByRegion for ${region}:`, err);
      return null;
    }
  }

  static async saveHero(region, heroData) {
    try {
      const key = `page_${region}_hero`;
      const val = typeof heroData === 'object' && heroData !== null ? JSON.stringify(heroData) : heroData;
      await db.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (err) {
      console.error(`Error in DestinationGuide.saveHero for ${region}:`, err);
      throw err;
    }
  }
}

export default DestinationGuide;
