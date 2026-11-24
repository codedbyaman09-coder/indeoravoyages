import pool from '../config/database.js';

class ExperiencesModel {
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

  // 1. Hero
  static async getHero() {
    return await this.getSetting('page_experiences_hero');
  }
  static async saveHero(data) {
    return await this.saveSetting('page_experiences_hero', data);
  }
  static async getHeroTheme() {
    return await this.getSetting('page_experiences_theme_hero');
  }
  static async saveHeroTheme(data) {
    return await this.saveSetting('page_experiences_theme_hero', data);
  }

  // 2. Postage
  static async getPostage() {
    return await this.getSetting('page_experiences_postage');
  }
  static async savePostage(data) {
    return await this.saveSetting('page_experiences_postage', data);
  }
  static async getPostageTheme() {
    return await this.getSetting('page_experiences_theme_postage');
  }
  static async savePostageTheme(data) {
    return await this.saveSetting('page_experiences_theme_postage', data);
  }

  // 3. Cards / Experiences List
  static async getCards() {
    return await this.getSetting('page_experiences_cards');
  }
  static async saveCards(data) {
    return await this.saveSetting('page_experiences_cards', data);
  }
  static async getCardsTheme() {
    return await this.getSetting('page_experiences_theme_cards');
  }
  static async saveCardsTheme(data) {
    return await this.saveSetting('page_experiences_theme_cards', data);
  }

  // 4. CTA
  static async getCta() {
    return await this.getSetting('page_experiences_cta');
  }
  static async saveCta(data) {
    return await this.saveSetting('page_experiences_cta', data);
  }
  static async getCtaTheme() {
    return await this.getSetting('page_experiences_theme_cta');
  }
  static async saveCtaTheme(data) {
    return await this.saveSetting('page_experiences_theme_cta', data);
  }

  // 5. Why
  static async getWhy() {
    return await this.getSetting('page_experiences_why');
  }
  static async saveWhy(data) {
    return await this.saveSetting('page_experiences_why', data);
  }
  static async getWhyTheme() {
    return await this.getSetting('page_experiences_theme_why');
  }
  static async saveWhyTheme(data) {
    return await this.saveSetting('page_experiences_theme_why', data);
  }

  // All Settings
  static async getAllPageSettings() {
    const [rows] = await pool.execute(
      "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_experiences_%'"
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

export default ExperiencesModel;

