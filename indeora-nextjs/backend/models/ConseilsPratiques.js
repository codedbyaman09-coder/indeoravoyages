import pool from '../config/database.js';

class ConseilsPratiquesModel {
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
  // 1. HERO SECTION
  // ==========================================
  static async getHero() {
    return await this.getSetting('page_conseils_pratiques_hero');
  }

  static async saveHero(data) {
    return await this.saveSetting('page_conseils_pratiques_hero', data);
  }

  static async getHeroTheme() {
    return await this.getSetting('page_conseils_pratiques_theme_hero');
  }

  static async saveHeroTheme(data) {
    return await this.saveSetting('page_conseils_pratiques_theme_hero', data);
  }

  // ==========================================
  // 2. POSTAGE SECTION
  // ==========================================
  static async getPostage() {
    return await this.getSetting('page_conseils_pratiques_postage');
  }

  static async savePostage(data) {
    return await this.saveSetting('page_conseils_pratiques_postage', data);
  }

  static async getPostageTheme() {
    return await this.getSetting('page_conseils_pratiques_theme_postage');
  }

  static async savePostageTheme(data) {
    return await this.saveSetting('page_conseils_pratiques_theme_postage', data);
  }

  // ==========================================
  // 3. NAV SECTION
  // ==========================================
  static async getNav() {
    return await this.getSetting('page_conseils_pratiques_nav');
  }

  static async saveNav(data) {
    return await this.saveSetting('page_conseils_pratiques_nav', data);
  }

  static async getNavTheme() {
    return await this.getSetting('page_conseils_pratiques_theme_nav');
  }

  static async saveNavTheme(data) {
    return await this.saveSetting('page_conseils_pratiques_theme_nav', data);
  }

  // ==========================================
  // 4. CHAPTERS SECTION (9 Practical Chapters)
  // ==========================================
  static async getChapters() {
    return await this.getSetting('page_conseils_pratiques_chapters');
  }

  static async saveChapters(data) {
    return await this.saveSetting('page_conseils_pratiques_chapters', data);
  }

  static async getChaptersTheme() {
    return await this.getSetting('page_conseils_pratiques_theme_chapters');
  }

  static async saveChaptersTheme(data) {
    return await this.saveSetting('page_conseils_pratiques_theme_chapters', data);
  }

  // ==========================================
  // 5. NEXT (Sources et Suite) SECTION
  // ==========================================
  static async getNext() {
    return await this.getSetting('page_conseils_pratiques_next');
  }

  static async saveNext(data) {
    return await this.saveSetting('page_conseils_pratiques_next', data);
  }

  static async getNextTheme() {
    return await this.getSetting('page_conseils_pratiques_theme_next');
  }

  static async saveNextTheme(data) {
    return await this.saveSetting('page_conseils_pratiques_theme_next', data);
  }

  // ==========================================
  // 6. WHY INDEORA SECTION
  // ==========================================
  static async getWhy() {
    return await this.getSetting('page_conseils_pratiques_why');
  }

  static async saveWhy(data) {
    return await this.saveSetting('page_conseils_pratiques_why', data);
  }

  static async getWhyTheme() {
    return await this.getSetting('page_conseils_pratiques_theme_why');
  }

  static async saveWhyTheme(data) {
    return await this.saveSetting('page_conseils_pratiques_theme_why', data);
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================
  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_conseils_pratiques_%'"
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
      console.error('Error in ConseilsPratiquesModel.getAllPageSettings:', error);
      throw error;
    }
  }
}

export default ConseilsPratiquesModel;
