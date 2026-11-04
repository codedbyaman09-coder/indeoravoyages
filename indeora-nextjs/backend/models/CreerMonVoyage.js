import pool from '../config/database.js';

class CreerMonVoyageModel {
  // ==========================================
  // 1. HERO SECTION
  // ==========================================
  static async getHero() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getHero:', error);
      throw error;
    }
  }

  static async saveHero(heroData) {
    try {
      const key = 'page_creer_mon_voyage_hero';
      const val = typeof heroData === 'object' && heroData !== null ? JSON.stringify(heroData) : heroData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveHero:', error);
      throw error;
    }
  }

  static async getHeroTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getHeroTheme:', error);
      throw error;
    }
  }

  static async saveHeroTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_hero';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveHeroTheme:', error);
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
        ['page_creer_mon_voyage_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getPostage:', error);
      throw error;
    }
  }

  static async savePostage(postageData) {
    try {
      const key = 'page_creer_mon_voyage_postage';
      const val = typeof postageData === 'object' && postageData !== null ? JSON.stringify(postageData) : postageData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.savePostage:', error);
      throw error;
    }
  }

  static async getPostageTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getPostageTheme:', error);
      throw error;
    }
  }

  static async savePostageTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_postage';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.savePostageTheme:', error);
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
        ['page_creer_mon_voyage_nav']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getNav:', error);
      throw error;
    }
  }

  static async saveNav(navData) {
    try {
      const key = 'page_creer_mon_voyage_nav';
      const val = typeof navData === 'object' && navData !== null ? JSON.stringify(navData) : navData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveNav:', error);
      throw error;
    }
  }

  static async getNavTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_nav']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getNavTheme:', error);
      throw error;
    }
  }

  static async saveNavTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_nav';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveNavTheme:', error);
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
        ['page_creer_mon_voyage_region']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getRegion:', error);
      throw error;
    }
  }

  static async saveRegion(regionData) {
    try {
      const key = 'page_creer_mon_voyage_region';
      const val = typeof regionData === 'object' && regionData !== null ? JSON.stringify(regionData) : regionData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveRegion:', error);
      throw error;
    }
  }

  static async getRegionTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_region']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getRegionTheme:', error);
      throw error;
    }
  }

  static async saveRegionTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_region';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveRegionTheme:', error);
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
        ['page_creer_mon_voyage_geographie']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getGeographie:', error);
      throw error;
    }
  }

  static async saveGeographie(geographieData) {
    try {
      const key = 'page_creer_mon_voyage_geographie';
      const val = typeof geographieData === 'object' && geographieData !== null ? JSON.stringify(geographieData) : geographieData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveGeographie:', error);
      throw error;
    }
  }

  static async getGeographieTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_geographie']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getGeographieTheme:', error);
      throw error;
    }
  }

  static async saveGeographieTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_geographie';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveGeographieTheme:', error);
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
        ['page_creer_mon_voyage_histoire']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getHistoire:', error);
      throw error;
    }
  }

  static async saveHistoire(histoireData) {
    try {
      const key = 'page_creer_mon_voyage_histoire';
      const val = typeof histoireData === 'object' && histoireData !== null ? JSON.stringify(histoireData) : histoireData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveHistoire:', error);
      throw error;
    }
  }

  static async getHistoireTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_histoire']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getHistoireTheme:', error);
      throw error;
    }
  }

  static async saveHistoireTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_histoire';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveHistoireTheme:', error);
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
        ['page_creer_mon_voyage_lieux']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getLieux:', error);
      throw error;
    }
  }

  static async saveLieux(lieuxData) {
    try {
      const key = 'page_creer_mon_voyage_lieux';
      const val = typeof lieuxData === 'object' && lieuxData !== null ? JSON.stringify(lieuxData) : lieuxData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveLieux:', error);
      throw error;
    }
  }

  static async getLieuxTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_lieux']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getLieuxTheme:', error);
      throw error;
    }
  }

  static async saveLieuxTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_lieux';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveLieuxTheme:', error);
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
        ['page_creer_mon_voyage_trips_header']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getTripsHeader:', error);
      throw error;
    }
  }

  static async saveTripsHeader(tripsHeaderData) {
    try {
      const key = 'page_creer_mon_voyage_trips_header';
      const val = typeof tripsHeaderData === 'object' && tripsHeaderData !== null ? JSON.stringify(tripsHeaderData) : tripsHeaderData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveTripsHeader:', error);
      throw error;
    }
  }

  static async getTripsHeaderTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_trips_header']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getTripsHeaderTheme:', error);
      throw error;
    }
  }

  static async saveTripsHeaderTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_trips_header';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveTripsHeaderTheme:', error);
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
        ['page_creer_mon_voyage_saveurs']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getSaveurs:', error);
      throw error;
    }
  }

  static async saveSaveurs(saveursData) {
    try {
      const key = 'page_creer_mon_voyage_saveurs';
      const val = typeof saveursData === 'object' && saveursData !== null ? JSON.stringify(saveursData) : saveursData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveSaveurs:', error);
      throw error;
    }
  }

  static async getSaveursTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_saveurs']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getSaveursTheme:', error);
      throw error;
    }
  }

  static async saveSaveursTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_saveurs';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveSaveursTheme:', error);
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
        ['page_creer_mon_voyage_vie_locale']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getVieLocale:', error);
      throw error;
    }
  }

  static async saveVieLocale(vieLocaleData) {
    try {
      const key = 'page_creer_mon_voyage_vie_locale';
      const val = typeof vieLocaleData === 'object' && vieLocaleData !== null ? JSON.stringify(vieLocaleData) : vieLocaleData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveVieLocale:', error);
      throw error;
    }
  }

  static async getVieLocaleTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_vie_locale']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getVieLocaleTheme:', error);
      throw error;
    }
  }

  static async saveVieLocaleTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_vie_locale';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveVieLocaleTheme:', error);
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
        ['page_creer_mon_voyage_preparer']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getPreparer:', error);
      throw error;
    }
  }

  static async savePreparer(preparerData) {
    try {
      const key = 'page_creer_mon_voyage_preparer';
      const val = typeof preparerData === 'object' && preparerData !== null ? JSON.stringify(preparerData) : preparerData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.savePreparer:', error);
      throw error;
    }
  }

  static async getPreparerTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_preparer']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getPreparerTheme:', error);
      throw error;
    }
  }

  static async savePreparerTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_preparer';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.savePreparerTheme:', error);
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
        ['page_creer_mon_voyage_reperes']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getReperes:', error);
      throw error;
    }
  }

  static async saveReperes(reperesData) {
    try {
      const key = 'page_creer_mon_voyage_reperes';
      const val = typeof reperesData === 'object' && reperesData !== null ? JSON.stringify(reperesData) : reperesData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveReperes:', error);
      throw error;
    }
  }

  static async getReperesTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_reperes']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getReperesTheme:', error);
      throw error;
    }
  }

  static async saveReperesTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_reperes';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveReperesTheme:', error);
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
        ['page_creer_mon_voyage_cards']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getCards:', error);
      throw error;
    }
  }

  static async saveCards(cardsData) {
    try {
      const key = 'page_creer_mon_voyage_cards';
      const val = typeof cardsData === 'object' && cardsData !== null ? JSON.stringify(cardsData) : cardsData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveCards:', error);
      throw error;
    }
  }

  static async getCardsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_cards']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getCardsTheme:', error);
      throw error;
    }
  }

  static async saveCardsTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_cards';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveCardsTheme:', error);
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
        ['page_creer_mon_voyage_cta']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getCta:', error);
      throw error;
    }
  }

  static async saveCta(ctaData) {
    try {
      const key = 'page_creer_mon_voyage_cta';
      const val = typeof ctaData === 'object' && ctaData !== null ? JSON.stringify(ctaData) : ctaData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveCta:', error);
      throw error;
    }
  }

  static async getCtaTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_cta']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getCtaTheme:', error);
      throw error;
    }
  }

  static async saveCtaTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_cta';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveCtaTheme:', error);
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
        ['page_creer_mon_voyage_why']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getWhy:', error);
      throw error;
    }
  }

  static async saveWhy(whyData) {
    try {
      const key = 'page_creer_mon_voyage_why';
      const val = typeof whyData === 'object' && whyData !== null ? JSON.stringify(whyData) : whyData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveWhy:', error);
      throw error;
    }
  }

  static async getWhyTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_why']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getWhyTheme:', error);
      throw error;
    }
  }

  static async saveWhyTheme(themeData) {
    try {
      const key = 'page_creer_mon_voyage_theme_why';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveWhyTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================
  
  // ==========================================
  // CONTACTS SECTION (Vishnu & Xavier)
  // ==========================================
  static async getContacts() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_contacts']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getContacts:', error);
      throw error;
    }
  }

  static async saveContacts(data) {
    try {
      const key = 'page_creer_mon_voyage_contacts';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveContacts:', error);
      throw error;
    }
  }

  static async getContactsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_contacts']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getContactsTheme:', error);
      throw error;
    }
  }

  static async saveContactsTheme(data) {
    try {
      const key = 'page_creer_mon_voyage_theme_contacts';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveContactsTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // ENQUIRY SECTION (Form & Steps)
  // ==========================================
  static async getEnquiry() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_enquiry']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getEnquiry:', error);
      throw error;
    }
  }

  static async saveEnquiry(data) {
    try {
      const key = 'page_creer_mon_voyage_enquiry';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveEnquiry:', error);
      throw error;
    }
  }

  static async getEnquiryTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['page_creer_mon_voyage_theme_enquiry']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.getEnquiryTheme:', error);
      throw error;
    }
  }

  static async saveEnquiryTheme(data) {
    try {
      const key = 'page_creer_mon_voyage_theme_enquiry';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in CreerMonVoyageModel.saveEnquiryTheme:', error);
      throw error;
    }
  }

  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_creer_mon_voyage_%'"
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
      console.error('Error in CreerMonVoyageModel.getAllPageSettings:', error);
      throw error;
    }
  }
}

export default CreerMonVoyageModel;
