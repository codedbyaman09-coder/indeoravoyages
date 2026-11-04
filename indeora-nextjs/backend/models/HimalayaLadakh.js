import pool from '../config/database.js';

class HimalayaLadakhModel {
  // ==========================================
  // 1. HERO SECTION
  // ==========================================
  static async getHero() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getHero:', error);
      throw error;
    }
  }

  static async saveHero(heroData) {
    try {
      const key = 'page_himalaya_ladakh_hero';
      const val = typeof heroData === 'object' && heroData !== null ? JSON.stringify(heroData) : heroData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveHero:', error);
      throw error;
    }
  }

  static async getHeroTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getHeroTheme:', error);
      throw error;
    }
  }

  static async saveHeroTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_hero';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveHeroTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 2. POSTAGE SECTION
  // ==========================================
  static async getPostage() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getPostage:', error);
      throw error;
    }
  }

  static async savePostage(postageData) {
    try {
      const key = 'page_himalaya_ladakh_postage';
      const val = typeof postageData === 'object' && postageData !== null ? JSON.stringify(postageData) : postageData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.savePostage:', error);
      throw error;
    }
  }

  static async getPostageTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getPostageTheme:', error);
      throw error;
    }
  }

  static async savePostageTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_postage';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.savePostageTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 3. NAVIGATION (READING INDEX)
  // ==========================================
  static async getNav() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_nav']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getNav:', error);
      throw error;
    }
  }

  static async saveNav(navData) {
    try {
      const key = 'page_himalaya_ladakh_nav';
      const val = typeof navData === 'object' && navData !== null ? JSON.stringify(navData) : navData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveNav:', error);
      throw error;
    }
  }

  static async getNavTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_nav']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getNavTheme:', error);
      throw error;
    }
  }

  static async saveNavTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_nav';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveNavTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 4. REGION (COMPRENDRE)
  // ==========================================
  static async getRegion() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_region']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getRegion:', error);
      throw error;
    }
  }

  static async saveRegion(regionData) {
    try {
      const key = 'page_himalaya_ladakh_region';
      const val = typeof regionData === 'object' && regionData !== null ? JSON.stringify(regionData) : regionData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveRegion:', error);
      throw error;
    }
  }

  static async getRegionTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_region']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getRegionTheme:', error);
      throw error;
    }
  }

  static async saveRegionTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_region';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveRegionTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 5. GEOGRAPHIE
  // ==========================================
  static async getGeographie() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_geographie']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getGeographie:', error);
      throw error;
    }
  }

  static async saveGeographie(geographieData) {
    try {
      const key = 'page_himalaya_ladakh_geographie';
      const val = typeof geographieData === 'object' && geographieData !== null ? JSON.stringify(geographieData) : geographieData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveGeographie:', error);
      throw error;
    }
  }

  static async getGeographieTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_geographie']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getGeographieTheme:', error);
      throw error;
    }
  }

  static async saveGeographieTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_geographie';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveGeographieTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 6. HISTOIRE
  // ==========================================
  static async getHistoire() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_histoire']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getHistoire:', error);
      throw error;
    }
  }

  static async saveHistoire(histoireData) {
    try {
      const key = 'page_himalaya_ladakh_histoire';
      const val = typeof histoireData === 'object' && histoireData !== null ? JSON.stringify(histoireData) : histoireData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveHistoire:', error);
      throw error;
    }
  }

  static async getHistoireTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_histoire']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getHistoireTheme:', error);
      throw error;
    }
  }

  static async saveHistoireTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_histoire';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveHistoireTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 7. LIEUX (PLACES TO VISIT)
  // ==========================================
  static async getLieux() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_lieux']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getLieux:', error);
      throw error;
    }
  }

  static async saveLieux(lieuxData) {
    try {
      const key = 'page_himalaya_ladakh_lieux';
      const val = typeof lieuxData === 'object' && lieuxData !== null ? JSON.stringify(lieuxData) : lieuxData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveLieux:', error);
      throw error;
    }
  }

  static async getLieuxTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_lieux']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getLieuxTheme:', error);
      throw error;
    }
  }

  static async saveLieuxTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_lieux';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveLieuxTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 8. TRIPS HEADER
  // ==========================================
  static async getTripsHeader() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_trips_header']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getTripsHeader:', error);
      throw error;
    }
  }

  static async saveTripsHeader(tripsHeaderData) {
    try {
      const key = 'page_himalaya_ladakh_trips_header';
      const val = typeof tripsHeaderData === 'object' && tripsHeaderData !== null ? JSON.stringify(tripsHeaderData) : tripsHeaderData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveTripsHeader:', error);
      throw error;
    }
  }

  static async getTripsHeaderTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_trips_header']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getTripsHeaderTheme:', error);
      throw error;
    }
  }

  static async saveTripsHeaderTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_trips_header';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveTripsHeaderTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 9. SAVEURS
  // ==========================================
  static async getSaveurs() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_saveurs']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getSaveurs:', error);
      throw error;
    }
  }

  static async saveSaveurs(saveursData) {
    try {
      const key = 'page_himalaya_ladakh_saveurs';
      const val = typeof saveursData === 'object' && saveursData !== null ? JSON.stringify(saveursData) : saveursData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveSaveurs:', error);
      throw error;
    }
  }

  static async getSaveursTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_saveurs']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getSaveursTheme:', error);
      throw error;
    }
  }

  static async saveSaveursTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_saveurs';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveSaveursTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 10. VIE LOCALE
  // ==========================================
  static async getVieLocale() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_vie_locale']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getVieLocale:', error);
      throw error;
    }
  }

  static async saveVieLocale(vieLocaleData) {
    try {
      const key = 'page_himalaya_ladakh_vie_locale';
      const val = typeof vieLocaleData === 'object' && vieLocaleData !== null ? JSON.stringify(vieLocaleData) : vieLocaleData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveVieLocale:', error);
      throw error;
    }
  }

  static async getVieLocaleTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_vie_locale']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getVieLocaleTheme:', error);
      throw error;
    }
  }

  static async saveVieLocaleTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_vie_locale';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveVieLocaleTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 11. PREPARER
  // ==========================================
  static async getPreparer() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_preparer']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getPreparer:', error);
      throw error;
    }
  }

  static async savePreparer(preparerData) {
    try {
      const key = 'page_himalaya_ladakh_preparer';
      const val = typeof preparerData === 'object' && preparerData !== null ? JSON.stringify(preparerData) : preparerData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.savePreparer:', error);
      throw error;
    }
  }

  static async getPreparerTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_preparer']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getPreparerTheme:', error);
      throw error;
    }
  }

  static async savePreparerTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_preparer';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.savePreparerTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 12. REPERES (SOURCES & GUIDES)
  // ==========================================
  static async getReperes() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_reperes']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getReperes:', error);
      throw error;
    }
  }

  static async saveReperes(reperesData) {
    try {
      const key = 'page_himalaya_ladakh_reperes';
      const val = typeof reperesData === 'object' && reperesData !== null ? JSON.stringify(reperesData) : reperesData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveReperes:', error);
      throw error;
    }
  }

  static async getReperesTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_reperes']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getReperesTheme:', error);
      throw error;
    }
  }

  static async saveReperesTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_reperes';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveReperesTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 13. CARDS (IDEES DE VOYAGE)
  // ==========================================
  static async getCards() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_cards']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getCards:', error);
      throw error;
    }
  }

  static async saveCards(cardsData) {
    try {
      const key = 'page_himalaya_ladakh_cards';
      const val = typeof cardsData === 'object' && cardsData !== null ? JSON.stringify(cardsData) : cardsData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveCards:', error);
      throw error;
    }
  }

  static async getCardsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_cards']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getCardsTheme:', error);
      throw error;
    }
  }

  static async saveCardsTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_cards';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveCardsTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 14. CTA (CALL TO ACTION)
  // ==========================================
  static async getCta() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_cta']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getCta:', error);
      throw error;
    }
  }

  static async saveCta(ctaData) {
    try {
      const key = 'page_himalaya_ladakh_cta';
      const val = typeof ctaData === 'object' && ctaData !== null ? JSON.stringify(ctaData) : ctaData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveCta:', error);
      throw error;
    }
  }

  static async getCtaTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_cta']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getCtaTheme:', error);
      throw error;
    }
  }

  static async saveCtaTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_cta';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveCtaTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 15. WHY INDEORA
  // ==========================================
  static async getWhy() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_why']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getWhy:', error);
      throw error;
    }
  }

  static async saveWhy(whyData) {
    try {
      const key = 'page_himalaya_ladakh_why';
      const val = typeof whyData === 'object' && whyData !== null ? JSON.stringify(whyData) : whyData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveWhy:', error);
      throw error;
    }
  }

  static async getWhyTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_himalaya_ladakh_theme_why']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getWhyTheme:', error);
      throw error;
    }
  }

  static async saveWhyTheme(themeData) {
    try {
      const key = 'page_himalaya_ladakh_theme_why';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.saveWhyTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================
  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_himalaya_ladakh_%'"
      );
      const settingsMap = {};
      if (rows && rows.length > 0) {
        rows.forEach((r) => {
          try {
            settingsMap[r.setting_key] = typeof r.setting_value === 'string'
              ? JSON.parse(r.setting_value)
              : r.setting_value;
          } catch {
            settingsMap[r.setting_key] = r.setting_value;
          }
        });
      }
      return settingsMap;
    } catch (error) {
      console.error('Error in HimalayaLadakhModel.getAllPageSettings:', error);
      throw error;
    }
  }
}

export default HimalayaLadakhModel;
