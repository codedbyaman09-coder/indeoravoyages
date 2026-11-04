import pool from '../config/database.js';

class DesertFestivalModel {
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
    return await this.getSetting('page_desert_festival_hero');
  }

  static async saveHero(heroData) {
    return await this.saveSetting('page_desert_festival_hero', heroData);
  }

  static async getHeroTheme() {
    return await this.getSetting('page_desert_festival_theme_hero');
  }

  static async saveHeroTheme(themeData) {
    return await this.saveSetting('page_desert_festival_theme_hero', themeData);
  }

  // ==========================================
  // 2. POSTAGE SECTION
  // ==========================================
  static async getPostage() {
    return await this.getSetting('page_desert_festival_postage');
  }

  static async savePostage(postageData) {
    return await this.saveSetting('page_desert_festival_postage', postageData);
  }

  static async getPostageTheme() {
    return await this.getSetting('page_desert_festival_theme_postage');
  }

  static async savePostageTheme(themeData) {
    return await this.saveSetting('page_desert_festival_theme_postage', themeData);
  }

  // ==========================================
  // GUIDE INTRO (COMPRENDRE AVANT DE PARTIR)
  // ==========================================
  static async getGuideIntro() {
    return await this.getSetting('page_desert_festival_guide_intro');
  }

  static async saveGuideIntro(guideData) {
    return await this.saveSetting('page_desert_festival_guide_intro', guideData);
  }

  static async getGuideIntroTheme() {
    return await this.getSetting('page_desert_festival_theme_guide_intro');
  }

  static async saveGuideIntroTheme(themeData) {
    return await this.saveSetting('page_desert_festival_theme_guide_intro', themeData);
  }

  // ==========================================
  // 3. NAVIGATION (READING INDEX)
  // ==========================================
  static async getNav() {
    return await this.getSetting('page_desert_festival_nav');
  }

  static async saveNav(navData) {
    return await this.saveSetting('page_desert_festival_nav', navData);
  }

  static async getNavTheme() {
    return await this.getSetting('page_desert_festival_theme_nav');
  }

  static async saveNavTheme(themeData) {
    return await this.saveSetting('page_desert_festival_theme_nav', themeData);
  }

  // ==========================================
  // 4. REGION
  // ==========================================
  static async getRegion() {
    return await this.getSetting('page_desert_festival_region');
  }

  static async saveRegion(data) {
    return await this.saveSetting('page_desert_festival_region', data);
  }

  static async getRegionTheme() {
    return await this.getSetting('page_desert_festival_theme_region');
  }

  static async saveRegionTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_region', data);
  }

  // ==========================================
  // 5. GEOGRAPHIE
  // ==========================================
  static async getGeographie() {
    return await this.getSetting('page_desert_festival_geographie');
  }

  static async saveGeographie(data) {
    return await this.saveSetting('page_desert_festival_geographie', data);
  }

  static async getGeographieTheme() {
    return await this.getSetting('page_desert_festival_theme_geographie');
  }

  static async saveGeographieTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_geographie', data);
  }

  // ==========================================
  // 6. HISTOIRE
  // ==========================================
  static async getHistoire() {
    return await this.getSetting('page_desert_festival_histoire');
  }

  static async saveHistoire(data) {
    return await this.saveSetting('page_desert_festival_histoire', data);
  }

  static async getHistoireTheme() {
    return await this.getSetting('page_desert_festival_theme_histoire');
  }

  static async saveHistoireTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_histoire', data);
  }

  // ==========================================
  // 7. LIEUX
  // ==========================================
  static async getLieux() {
    return await this.getSetting('page_desert_festival_lieux');
  }

  static async saveLieux(data) {
    return await this.saveSetting('page_desert_festival_lieux', data);
  }

  static async getLieuxTheme() {
    return await this.getSetting('page_desert_festival_theme_lieux');
  }

  static async saveLieuxTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_lieux', data);
  }

  // ==========================================
  // 8. TRIPS HEADER
  // ==========================================
  static async getTripsHeader() {
    return await this.getSetting('page_desert_festival_trips_header');
  }

  static async saveTripsHeader(data) {
    return await this.saveSetting('page_desert_festival_trips_header', data);
  }

  static async getTripsHeaderTheme() {
    return await this.getSetting('page_desert_festival_theme_trips_header');
  }

  static async saveTripsHeaderTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_trips_header', data);
  }

  // ==========================================
  // 9. CARDS
  // ==========================================
  static async getCards() {
    return await this.getSetting('page_desert_festival_cards');
  }

  static async saveCards(data) {
    return await this.saveSetting('page_desert_festival_cards', data);
  }

  static async getCardsTheme() {
    return await this.getSetting('page_desert_festival_theme_cards');
  }

  static async saveCardsTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_cards', data);
  }

  // ==========================================
  // 10. SAVEURS
  // ==========================================
  static async getSaveurs() {
    return await this.getSetting('page_desert_festival_saveurs');
  }

  static async saveSaveurs(data) {
    return await this.saveSetting('page_desert_festival_saveurs', data);
  }

  static async getSaveursTheme() {
    return await this.getSetting('page_desert_festival_theme_saveurs');
  }

  static async saveSaveursTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_saveurs', data);
  }

  // ==========================================
  // 11. VIE LOCALE
  // ==========================================
  static async getVieLocale() {
    return await this.getSetting('page_desert_festival_vie_locale');
  }

  static async saveVieLocale(data) {
    return await this.saveSetting('page_desert_festival_vie_locale', data);
  }

  static async getVieLocaleTheme() {
    return await this.getSetting('page_desert_festival_theme_vie_locale');
  }

  static async saveVieLocaleTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_vie_locale', data);
  }

  // ==========================================
  // 12. PREPARER
  // ==========================================
  static async getPreparer() {
    return await this.getSetting('page_desert_festival_preparer');
  }

  static async savePreparer(data) {
    return await this.saveSetting('page_desert_festival_preparer', data);
  }

  static async getPreparerTheme() {
    return await this.getSetting('page_desert_festival_theme_preparer');
  }

  static async savePreparerTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_preparer', data);
  }

  // ==========================================
  // 13. REPERES
  // ==========================================
  static async getReperes() {
    return await this.getSetting('page_desert_festival_reperes');
  }

  static async saveReperes(data) {
    return await this.saveSetting('page_desert_festival_reperes', data);
  }

  static async getReperesTheme() {
    return await this.getSetting('page_desert_festival_theme_reperes');
  }

  static async saveReperesTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_reperes', data);
  }

  // ==========================================
  // 14. CTA
  // ==========================================
  static async getCta() {
    return await this.getSetting('page_desert_festival_cta');
  }

  static async saveCta(data) {
    return await this.saveSetting('page_desert_festival_cta', data);
  }

  static async getCtaTheme() {
    return await this.getSetting('page_desert_festival_theme_cta');
  }

  static async saveCtaTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_cta', data);
  }

  // ==========================================
  // 15. WHY
  // ==========================================
  static async getWhy() {
    return await this.getSetting('page_desert_festival_why');
  }

  static async saveWhy(data) {
    return await this.saveSetting('page_desert_festival_why', data);
  }

  static async getWhyTheme() {
    return await this.getSetting('page_desert_festival_theme_why');
  }

  static async saveWhyTheme(data) {
    return await this.saveSetting('page_desert_festival_theme_why', data);
  }

  // ==========================================
  // 16. ARTICLES SECTION
  // ==========================================
  static async getArticles() {
    return await this.getSetting('page_desert_festival_articles');
  }

  static async saveArticles(articlesData) {
    return await this.saveSetting('page_desert_festival_articles', articlesData);
  }

  static async getArticlesTheme() {
    return await this.getSetting('page_desert_festival_theme_articles');
  }

  static async saveArticlesTheme(themeData) {
    return await this.saveSetting('page_desert_festival_theme_articles', themeData);
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================
  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_desert_festival_%'"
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
      console.error('Error in DesertFestivalModel.getAllPageSettings:', error);
      throw error;
    }
  }
}

export default DesertFestivalModel;
