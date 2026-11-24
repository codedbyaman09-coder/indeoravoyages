import pool from '../config/database.js';

class RencontresArtisansModel {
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
    return await this.getSetting('page_rencontres_artisans_hero');
  }

  static async saveHero(data) {
    return await this.saveSetting('page_rencontres_artisans_hero', data);
  }

  static async getHeroTheme() {
    return await this.getSetting('page_rencontres_artisans_theme_hero');
  }

  static async saveHeroTheme(data) {
    return await this.saveSetting('page_rencontres_artisans_theme_hero', data);
  }

  // ==========================================
  // 2. POSTAGE STRIP SECTION
  // ==========================================
  static async getPostage() {
    return await this.getSetting('page_rencontres_artisans_postage');
  }

  static async savePostage(data) {
    return await this.saveSetting('page_rencontres_artisans_postage', data);
  }

  // ==========================================
  // 3. EXPERIENCE STORY (ARTICLES)
  // ==========================================
  static async getStory() {
    return await this.getSetting('page_rencontres_artisans_story');
  }

  static async saveStory(data) {
    return await this.saveSetting('page_rencontres_artisans_story', data);
  }

  // ==========================================
  // 4. SIGNATURE CTA
  // ==========================================
  static async getCta() {
    return await this.getSetting('page_rencontres_artisans_cta');
  }

  static async saveCta(data) {
    return await this.saveSetting('page_rencontres_artisans_cta', data);
  }

  // ==========================================
  // 5. WHY INDEORA (4 CARDS)
  // ==========================================
  static async getWhy() {
    return await this.getSetting('page_rencontres_artisans_why');
  }

  static async saveWhy(data) {
    return await this.saveSetting('page_rencontres_artisans_why', data);
  }

  // ==========================================
  // 6. ALL DATA
  // ==========================================
  static async getAll() {
    const [hero, heroTheme, postage, story, cta, why] = await Promise.all([
      this.getHero(),
      this.getHeroTheme(),
      this.getPostage(),
      this.getStory(),
      this.getCta(),
      this.getWhy()
    ]);

    return {
      hero,
      heroTheme,
      postage,
      story,
      cta,
      why
    };
  }
}

export default RencontresArtisansModel;

