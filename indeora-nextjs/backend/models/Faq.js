import pool from '../config/database.js';

class FaqModel {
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
    return await this.getSetting('page_faq_hero');
  }

  static async saveHero(data) {
    return await this.saveSetting('page_faq_hero', data);
  }

  static async getHeroTheme() {
    return await this.getSetting('page_faq_theme_hero');
  }

  static async saveHeroTheme(data) {
    return await this.saveSetting('page_faq_theme_hero', data);
  }

  // ==========================================
  // 2. FAQ QUESTIONS (12 Principal Questions)
  // ==========================================
  static async getQuestions() {
    return await this.getSetting('page_faq_questions');
  }

  static async saveQuestions(data) {
    return await this.saveSetting('page_faq_questions', data);
  }

  static async getQuestionsTheme() {
    return await this.getSetting('page_faq_theme_questions');
  }

  static async saveQuestionsTheme(data) {
    return await this.saveSetting('page_faq_theme_questions', data);
  }

  // ==========================================
  // 3. CTA SECTION (Imaginons la suite ensemble)
  // ==========================================
  static async getCta() {
    return await this.getSetting('page_faq_cta');
  }

  static async saveCta(data) {
    return await this.saveSetting('page_faq_cta', data);
  }

  static async getCtaTheme() {
    return await this.getSetting('page_faq_theme_cta');
  }

  static async saveCtaTheme(data) {
    return await this.saveSetting('page_faq_theme_cta', data);
  }

  // ==========================================
  // 4. SECOND FAQ (Pour affiner votre projet)
  // ==========================================
  static async getSecondFaq() {
    return await this.getSetting('page_faq_second');
  }

  static async saveSecondFaq(data) {
    return await this.saveSetting('page_faq_second', data);
  }

  static async getSecondFaqTheme() {
    return await this.getSetting('page_faq_theme_second');
  }

  static async saveSecondFaqTheme(data) {
    return await this.saveSetting('page_faq_theme_second', data);
  }

  // ==========================================
  // 5. WHY INDEORA SECTION
  // ==========================================
  static async getWhy() {
    return await this.getSetting('page_faq_why');
  }

  static async saveWhy(data) {
    return await this.saveSetting('page_faq_why', data);
  }

  static async getWhyTheme() {
    return await this.getSetting('page_faq_theme_why');
  }

  static async saveWhyTheme(data) {
    return await this.saveSetting('page_faq_theme_why', data);
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================
  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_faq_%'"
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
      console.error('Error in FaqModel.getAllPageSettings:', error);
      throw error;
    }
  }
}

export default FaqModel;

