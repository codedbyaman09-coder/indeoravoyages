import pool from '../config/database.js';

class InspirationsModel {
  // ─── HERO (content) ─────────────────────────────────────────────────────────
  static async getHero() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getHero:', error);
      throw error;
    }
  }

  static async saveHero(heroData) {
    try {
      const key = 'inspirations_hero';
      const val = typeof heroData === 'object' && heroData !== null ? JSON.stringify(heroData) : heroData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveHero:', error);
      throw error;
    }
  }

  // ─── HERO THEME (styling) ────────────────────────────────────────────────────
  static async getHeroTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_theme_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getHeroTheme:', error);
      throw error;
    }
  }

  static async saveHeroTheme(themeData) {
    try {
      const key = 'inspirations_theme_hero';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveHeroTheme:', error);
      throw error;
    }
  }

  // ─── POSTAGE STRIP (content) ─────────────────────────────────────────────────
  static async getPostage() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getPostage:', error);
      throw error;
    }
  }

  static async savePostage(data) {
    try {
      const key = 'inspirations_postage';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.savePostage:', error);
      throw error;
    }
  }

  // ─── POSTAGE THEME ───────────────────────────────────────────────────────────
  static async getPostageTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_theme_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getPostageTheme:', error);
      throw error;
    }
  }

  static async savePostageTheme(data) {
    try {
      const key = 'inspirations_theme_postage';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.savePostageTheme:', error);
      throw error;
    }
  }

  // ─── FESTIVAL INTRO (content) ────────────────────────────────────────────────
  static async getFestivalIntro() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_festival_intro']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getFestivalIntro:', error);
      throw error;
    }
  }

  static async saveFestivalIntro(data) {
    try {
      const key = 'inspirations_festival_intro';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveFestivalIntro:', error);
      throw error;
    }
  }

  // ─── FESTIVAL INTRO THEME ────────────────────────────────────────────────────
  static async getFestivalIntroTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_theme_festival_intro']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getFestivalIntroTheme:', error);
      throw error;
    }
  }

  static async saveFestivalIntroTheme(data) {
    try {
      const key = 'inspirations_theme_festival_intro';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveFestivalIntroTheme:', error);
      throw error;
    }
  }

  // ─── SEASONS (content) ───────────────────────────────────────────────────────
  static async getSeasons() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_seasons']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getSeasons:', error);
      throw error;
    }
  }

  static async saveSeasons(data) {
    try {
      const key = 'inspirations_seasons';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveSeasons:', error);
      throw error;
    }
  }

  // ─── SEASONS THEME ───────────────────────────────────────────────────────────
  static async getSeasonsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_theme_seasons']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getSeasonsTheme:', error);
      throw error;
    }
  }

  static async saveSeasonsTheme(data) {
    try {
      const key = 'inspirations_theme_seasons';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveSeasonsTheme:', error);
      throw error;
    }
  }

  // ─── CALENDAR (content) ──────────────────────────────────────────────────────
  static async getCalendar() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_calendar']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getCalendar:', error);
      throw error;
    }
  }

  static async saveCalendar(data) {
    try {
      const key = 'inspirations_calendar';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveCalendar:', error);
      throw error;
    }
  }

  // ─── CALENDAR THEME ──────────────────────────────────────────────────────────
  static async getCalendarTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_theme_calendar']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getCalendarTheme:', error);
      throw error;
    }
  }

  static async saveCalendarTheme(data) {
    try {
      const key = 'inspirations_theme_calendar';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveCalendarTheme:', error);
      throw error;
    }
  }


  static async getPracticalAdvice() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_practical_advice']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getPracticalAdvice:', error);
      throw error;
    }
  }

  static async savePracticalAdvice(data) {
    try {
      const key = 'inspirations_practical_advice';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.savePracticalAdvice:', error);
      throw error;
    }
  }

  // ─── PRACTICAL ADVICE THEME ──────────────────────────────────────────────────
  static async getPracticalAdviceTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_theme_practical_advice']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getPracticalAdviceTheme:', error);
      throw error;
    }
  }

  static async savePracticalAdviceTheme(data) {
    try {
      const key = 'inspirations_theme_practical_advice';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.savePracticalAdviceTheme:', error);
      throw error;
    }
  }


  static async getBonMoment() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_bon_moment']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getBonMoment:', error);
      throw error;
    }
  }

  static async getBonMomentTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['inspirations_theme_bon_moment']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in InspirationsModel.getBonMomentTheme:', error);
      throw error;
    }
  }

  static async saveBonMomentTheme(data) {
    try {
      const key = 'inspirations_theme_bon_moment';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveBonMomentTheme:', error);
      throw error;
    }
  }

  static async saveBonMoment(data) {
    try {
      const key = 'inspirations_bon_moment';
      const val = typeof data === 'object' && data !== null ? JSON.stringify(data) : data;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in InspirationsModel.saveBonMoment:', error);
      throw error;
    }
  }
}

export default InspirationsModel;
