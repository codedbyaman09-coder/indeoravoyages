import pool from '../config/database.js';

class VoyagesModel {
  // ==========================================
  // 1. HERO SECTION
  // ==========================================
  static async getHero() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getHero:', error);
      throw error;
    }
  }

  static async saveHero(heroData) {
    try {
      const key = 'page_voyages_hero';
      const val = typeof heroData === 'object' && heroData !== null ? JSON.stringify(heroData) : heroData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveHero:', error);
      throw error;
    }
  }

  static async getHeroTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_theme_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getHeroTheme:', error);
      throw error;
    }
  }

  static async saveHeroTheme(themeData) {
    try {
      const key = 'page_voyages_theme_hero';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveHeroTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 2. INTRO / RHYTHME SECTION ("Tout commence par votre rythme.")
  // ==========================================
  static async getIntro() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_intro']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getIntro:', error);
      throw error;
    }
  }

  static async saveIntro(introData) {
    try {
      const key = 'page_voyages_intro';
      const val = typeof introData === 'object' && introData !== null ? JSON.stringify(introData) : introData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveIntro:', error);
      throw error;
    }
  }

  static async getIntroTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_theme_intro']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getIntroTheme:', error);
      throw error;
    }
  }

  static async saveIntroTheme(themeData) {
    try {
      const key = 'page_voyages_theme_intro';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveIntroTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 3. SHOWCASE / CAROUSEL COLLECTION SECTION
  // ==========================================
  static async getShowcase() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_showcase']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getShowcase:', error);
      throw error;
    }
  }

  static async saveShowcase(data) {
    try {
      const key = 'page_voyages_showcase';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveShowcase:', error);
      throw error;
    }
  }

  static async getShowcaseTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_theme_showcase']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getShowcaseTheme:', error);
      throw error;
    }
  }

  static async saveShowcaseTheme(themeData) {
    try {
      const key = 'page_voyages_theme_showcase';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveShowcaseTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 4. REGIONS SECTION (Nord, Sud, Himalaya, Gange)
  // ==========================================
  static async getRegions() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_regions']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getRegions:', error);
      throw error;
    }
  }

  static async saveRegions(data) {
    try {
      const key = 'page_voyages_regions';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveRegions:', error);
      throw error;
    }
  }

  static async getRegionsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_theme_regions']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getRegionsTheme:', error);
      throw error;
    }
  }

  static async saveRegionsTheme(themeData) {
    try {
      const key = 'page_voyages_theme_regions';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveRegionsTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 5. CTA SECTION (Votre histoire reste à écrire)
  // ==========================================
  static async getCta() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_cta']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getCta:', error);
      throw error;
    }
  }

  static async saveCta(data) {
    try {
      const key = 'page_voyages_cta';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveCta:', error);
      throw error;
    }
  }

  // ==========================================
  // 6. WHY INDEORA SECTION (Pourquoi voyager avec Indeora)
  // ==========================================
  static async getWhy() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_voyages_why']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in VoyagesModel.getWhy:', error);
      throw error;
    }
  }

  static async saveWhy(data) {
    try {
      const key = 'page_voyages_why';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in VoyagesModel.saveWhy:', error);
      throw error;
    }
  }
}

export default VoyagesModel;
