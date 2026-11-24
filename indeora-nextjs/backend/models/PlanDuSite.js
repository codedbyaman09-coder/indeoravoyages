import pool from '../config/database.js';

class PlanDuSiteModel {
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
    return await this.getSetting('page_plan_du_site_hero');
  }

  static async saveHero(data) {
    return await this.saveSetting('page_plan_du_site_hero', data);
  }

  static async getHeroTheme() {
    return await this.getSetting('page_plan_du_site_theme_hero');
  }

  static async saveHeroTheme(data) {
    return await this.saveSetting('page_plan_du_site_theme_hero', data);
  }

  // ==========================================
  // 2. SITEMAP DIRECTORY LINKS
  // ==========================================
  static async getLinks() {
    return await this.getSetting('page_plan_du_site_links');
  }

  static async saveLinks(data) {
    return await this.saveSetting('page_plan_du_site_links', data);
  }

  static async getLinksTheme() {
    return await this.getSetting('page_plan_du_site_theme_links');
  }

  static async saveLinksTheme(data) {
    return await this.saveSetting('page_plan_du_site_theme_links', data);
  }

  // ==========================================
  // 3. WHY INDEORA SECTION
  // ==========================================
  static async getWhy() {
    return await this.getSetting('page_plan_du_site_why');
  }

  static async saveWhy(data) {
    return await this.saveSetting('page_plan_du_site_why', data);
  }

  static async getWhyTheme() {
    return await this.getSetting('page_plan_du_site_theme_why');
  }

  static async saveWhyTheme(data) {
    return await this.saveSetting('page_plan_du_site_theme_why', data);
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================
  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_plan_du_site_%'"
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
      console.error('Error in PlanDuSiteModel.getAllPageSettings:', error);
      throw error;
    }
  }
}

export default PlanDuSiteModel;

