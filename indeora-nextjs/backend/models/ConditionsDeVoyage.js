import pool from '../config/database.js';

class ConditionsDeVoyageModel {
  // ==========================================
  // COMMON DATABASE HELPERS
  // ==========================================
  static async getSetting(key) {
    const [rows] = await pool.execute(
      'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
      [key]
    );

    if (rows && rows.length > 0) {
      const val = rows[0].setting_value;
      return typeof val === 'string' ? JSON.parse(val) : val;
    }

    return null;
  }

  static async saveSetting(key, data) {
    const val =
      typeof data === 'object' && data !== null
        ? JSON.stringify(data)
        : data;

    await pool.execute(
      'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
      [key, val, val]
    );

    return true;
  }

  // ==========================================
  // 1. OPENING SECTION
  // ==========================================
  static async getOpening() {
    return await this.getSetting('page_conditions_de_voyage_opening');
  }

  static async saveOpening(data) {
    return await this.saveSetting('page_conditions_de_voyage_opening', data);
  }

  static async getOpeningTheme() {
    return await this.getSetting('page_conditions_de_voyage_theme_opening');
  }

  static async saveOpeningTheme(data) {
    return await this.saveSetting('page_conditions_de_voyage_theme_opening', data);
  }

  // ==========================================
  // 2. NAV (Sommaire) SECTION
  // ==========================================
  static async getNav() {
    return await this.getSetting('page_conditions_de_voyage_nav');
  }

  static async saveNav(data) {
    return await this.saveSetting('page_conditions_de_voyage_nav', data);
  }

  static async getNavTheme() {
    return await this.getSetting('page_conditions_de_voyage_theme_nav');
  }

  static async saveNavTheme(data) {
    return await this.saveSetting('page_conditions_de_voyage_theme_nav', data);
  }

  // ==========================================
  // 3. CHAPTERS SECTION (01, 02, 03)
  // ==========================================
  static async getChapters() {
    return await this.getSetting('page_conditions_de_voyage_chapters');
  }

  static async saveChapters(data) {
    return await this.saveSetting('page_conditions_de_voyage_chapters', data);
  }

  static async getChaptersTheme() {
    return await this.getSetting('page_conditions_de_voyage_theme_chapters');
  }

  static async saveChaptersTheme(data) {
    return await this.saveSetting('page_conditions_de_voyage_theme_chapters', data);
  }

  // ==========================================
  // 4. CTA (Une question sur votre dossier ?) SECTION
  // ==========================================
  static async getCta() {
    return await this.getSetting('page_conditions_de_voyage_cta');
  }

  static async saveCta(data) {
    return await this.saveSetting('page_conditions_de_voyage_cta', data);
  }

  static async getCtaTheme() {
    return await this.getSetting('page_conditions_de_voyage_theme_cta');
  }

  static async saveCtaTheme(data) {
    return await this.saveSetting('page_conditions_de_voyage_theme_cta', data);
  }

  // ==========================================
  // 5. WHY INDEORA SECTION
  // ==========================================
  static async getWhy() {
    return await this.getSetting('page_conditions_de_voyage_why');
  }

  static async saveWhy(data) {
    return await this.saveSetting('page_conditions_de_voyage_why', data);
  }

  static async getWhyTheme() {
    return await this.getSetting('page_conditions_de_voyage_theme_why');
  }

  static async saveWhyTheme(data) {
    return await this.saveSetting('page_conditions_de_voyage_theme_why', data);
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================
  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_conditions_de_voyage_%'"
      );

      const settingsMap = {};
      if (rows && rows.length > 0) {
        rows.forEach((r) => {
          try {
            settingsMap[r.setting_key] =
              typeof r.setting_value === 'string'
                ? JSON.parse(r.setting_value)
                : r.setting_value;
          } catch {
            settingsMap[r.setting_key] = r.setting_value;
          }
        });
      }

      return settingsMap;
    } catch (error) {
      console.error('Error in ConditionsDeVoyageModel.getAllPageSettings:', error);
      throw error;
    }
  }
}

export default ConditionsDeVoyageModel;

