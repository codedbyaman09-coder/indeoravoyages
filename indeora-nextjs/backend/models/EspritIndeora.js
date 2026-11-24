import pool from '../config/database.js';

class EspritIndeoraModel {
  // Helper to get a setting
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

  // Helper to save a setting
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
    return await this.getSetting('page_esprit_indeora_hero');
  }

  static async saveHero(data) {
    return await this.saveSetting('page_esprit_indeora_hero', data);
  }

  static async getHeroTheme() {
    return await this.getSetting('page_esprit_indeora_theme_hero');
  }

  static async saveHeroTheme(data) {
    return await this.saveSetting('page_esprit_indeora_theme_hero', data);
  }

  // ==========================================
  // 2. POSTAGE SECTION
  // ==========================================
  static async getPostage() {
    return await this.getSetting('page_esprit_indeora_postage');
  }

  static async savePostage(data) {
    return await this.saveSetting('page_esprit_indeora_postage', data);
  }

  static async getPostageTheme() {
    return await this.getSetting('page_esprit_indeora_theme_postage');
  }

  static async savePostageTheme(data) {
    return await this.saveSetting('page_esprit_indeora_theme_postage', data);
  }

  // ==========================================
  // 3. READING INDEX / NAV
  // ==========================================
  static async getNav() {
    return await this.getSetting('page_esprit_indeora_nav');
  }

  static async saveNav(data) {
    return await this.saveSetting('page_esprit_indeora_nav', data);
  }

  static async getNavTheme() {
    return await this.getSetting('page_esprit_indeora_theme_nav');
  }

  static async saveNavTheme(data) {
    return await this.saveSetting('page_esprit_indeora_theme_nav', data);
  }

  // ==========================================
  // 4. STORIES / SECTIONS
  // ==========================================
  static async getStories() {
    return await this.getSetting('page_esprit_indeora_stories');
  }

  static async saveStories(data) {
    return await this.saveSetting('page_esprit_indeora_stories', data);
  }

  static async getStoriesTheme() {
    return await this.getSetting('page_esprit_indeora_theme_stories');
  }

  static async saveStoriesTheme(data) {
    return await this.saveSetting('page_esprit_indeora_theme_stories', data);
  }

  // ==========================================
  // 5. CTA SECTION
  // ==========================================
  static async getCta() {
    return await this.getSetting('page_esprit_indeora_cta');
  }

  static async saveCta(data) {
    return await this.saveSetting('page_esprit_indeora_cta', data);
  }

  static async getCtaTheme() {
    return await this.getSetting('page_esprit_indeora_theme_cta');
  }

  static async saveCtaTheme(data) {
    return await this.saveSetting('page_esprit_indeora_theme_cta', data);
  }

  // ==========================================
  // 6. WHY SECTION
  // ==========================================
  static async getWhy() {
    return await this.getSetting('page_esprit_indeora_why');
  }

  static async saveWhy(data) {
    return await this.saveSetting('page_esprit_indeora_why', data);
  }

  static async getWhyTheme() {
    return await this.getSetting('page_esprit_indeora_theme_why');
  }

  static async saveWhyTheme(data) {
    return await this.saveSetting('page_esprit_indeora_theme_why', data);
  }

  // ==========================================
  // GET ALL SETTINGS
  // ==========================================
  static async getAllPageSettings() {
    const [rows] = await pool.execute(
      "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_esprit_indeora_%'"
    );

    const map = {};
    if (rows && rows.length > 0) {
      for (const r of rows) {
        try {
          map[r.setting_key] = typeof r.setting_value === 'string' ? JSON.parse(r.setting_value) : r.setting_value;
        } catch {
          map[r.setting_key] = r.setting_value;
        }
      }
    }
    return map;
  }
}

export default EspritIndeoraModel;

