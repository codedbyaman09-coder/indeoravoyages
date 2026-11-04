
import pool from '../config/database.js';

class CerfsVolantsModel {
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
    try {
      return await this.getSetting('page_cerfs_volants_hero');
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getHero:', error);
      throw error;
    }
  }

  static async saveHero(heroData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_hero',
        heroData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveHero:', error);
      throw error;
    }
  }

  static async getHeroTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_hero'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getHeroTheme:', error);
      throw error;
    }
  }

  static async saveHeroTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_hero',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveHeroTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 2. POSTAGE SECTION
  // ==========================================

  static async getPostage() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_postage'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getPostage:', error);
      throw error;
    }
  }

  static async savePostage(postageData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_postage',
        postageData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.savePostage:', error);
      throw error;
    }
  }

  static async getPostageTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_postage'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getPostageTheme:', error);
      throw error;
    }
  }

  static async savePostageTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_postage',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.savePostageTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // GUIDE INTRO (COMPRENDRE AVANT DE PARTIR)
  // ==========================================

  static async getGuideIntro() {
    try {
      return await this.getSetting('page_cerfs_volants_guide_intro');
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getGuideIntro:', error);
      throw error;
    }
  }

  static async saveGuideIntro(guideData) {
    try {
      return await this.saveSetting('page_cerfs_volants_guide_intro', guideData);
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveGuideIntro:', error);
      throw error;
    }
  }

  static async getGuideIntroTheme() {
    try {
      return await this.getSetting('page_cerfs_volants_theme_guide_intro');
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getGuideIntroTheme:', error);
      throw error;
    }
  }

  static async saveGuideIntroTheme(themeData) {
    try {
      return await this.saveSetting('page_cerfs_volants_theme_guide_intro', themeData);
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveGuideIntroTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 3. NAVIGATION (READING INDEX)
  // ==========================================

  static async getNav() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_nav'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getNav:', error);
      throw error;
    }
  }

  static async saveNav(navData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_nav',
        navData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveNav:', error);
      throw error;
    }
  }

  static async getNavTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_nav'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getNavTheme:', error);
      throw error;
    }
  }

  static async saveNavTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_nav',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveNavTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 4. REGION (COMPRENDRE)
  // ==========================================

  static async getRegion() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_region'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getRegion:', error);
      throw error;
    }
  }

  static async saveRegion(regionData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_region',
        regionData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveRegion:', error);
      throw error;
    }
  }

  static async getRegionTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_region'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getRegionTheme:', error);
      throw error;
    }
  }

  static async saveRegionTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_region',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveRegionTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 5. GEOGRAPHIE
  // ==========================================

  static async getGeographie() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_geographie'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getGeographie:', error);
      throw error;
    }
  }

  static async saveGeographie(geographieData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_geographie',
        geographieData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveGeographie:', error);
      throw error;
    }
  }

  static async getGeographieTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_geographie'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getGeographieTheme:', error);
      throw error;
    }
  }

  static async saveGeographieTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_geographie',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveGeographieTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 6. HISTOIRE
  // ==========================================

  static async getHistoire() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_histoire'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getHistoire:', error);
      throw error;
    }
  }

  static async saveHistoire(histoireData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_histoire',
        histoireData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveHistoire:', error);
      throw error;
    }
  }

  static async getHistoireTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_histoire'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getHistoireTheme:', error);
      throw error;
    }
  }

  static async saveHistoireTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_histoire',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveHistoireTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 7. LIEUX (PLACES TO VISIT)
  // ==========================================

  static async getLieux() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_lieux'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getLieux:', error);
      throw error;
    }
  }

  static async saveLieux(lieuxData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_lieux',
        lieuxData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveLieux:', error);
      throw error;
    }
  }

  static async getLieuxTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_lieux'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getLieuxTheme:', error);
      throw error;
    }
  }

  static async saveLieuxTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_lieux',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveLieuxTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 8. TRIPS HEADER
  // ==========================================

  static async getTripsHeader() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_trips_header'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getTripsHeader:', error);
      throw error;
    }
  }

  static async saveTripsHeader(tripsHeaderData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_trips_header',
        tripsHeaderData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveTripsHeader:', error);
      throw error;
    }
  }

  static async getTripsHeaderTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_trips_header'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getTripsHeaderTheme:', error);
      throw error;
    }
  }

  static async saveTripsHeaderTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_trips_header',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveTripsHeaderTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 9. SAVEURS
  // ==========================================

  static async getSaveurs() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_saveurs'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getSaveurs:', error);
      throw error;
    }
  }

  static async saveSaveurs(saveursData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_saveurs',
        saveursData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveSaveurs:', error);
      throw error;
    }
  }

  static async getSaveursTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_saveurs'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getSaveursTheme:', error);
      throw error;
    }
  }

  static async saveSaveursTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_saveurs',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveSaveursTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 10. VIE LOCALE
  // ==========================================

  static async getVieLocale() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_vie_locale'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getVieLocale:', error);
      throw error;
    }
  }

  static async saveVieLocale(vieLocaleData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_vie_locale',
        vieLocaleData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveVieLocale:', error);
      throw error;
    }
  }

  static async getVieLocaleTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_vie_locale'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getVieLocaleTheme:', error);
      throw error;
    }
  }

  static async saveVieLocaleTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_vie_locale',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveVieLocaleTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 11. PREPARER
  // ==========================================

  static async getPreparer() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_preparer'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getPreparer:', error);
      throw error;
    }
  }

  static async savePreparer(preparerData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_preparer',
        preparerData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.savePreparer:', error);
      throw error;
    }
  }

  static async getPreparerTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_preparer'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getPreparerTheme:', error);
      throw error;
    }
  }

  static async savePreparerTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_preparer',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.savePreparerTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 12. REPERES (SOURCES & GUIDES)
  // ==========================================

  static async getReperes() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_reperes'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getReperes:', error);
      throw error;
    }
  }

  static async saveReperes(reperesData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_reperes',
        reperesData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveReperes:', error);
      throw error;
    }
  }

  static async getReperesTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_reperes'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getReperesTheme:', error);
      throw error;
    }
  }

  static async saveReperesTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_reperes',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveReperesTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 13. CARDS (IDEES DE VOYAGE)
  // ==========================================

  static async getCards() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_cards'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getCards:', error);
      throw error;
    }
  }

  static async saveCards(cardsData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_cards',
        cardsData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveCards:', error);
      throw error;
    }
  }

  static async getCardsTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_cards'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getCardsTheme:', error);
      throw error;
    }
  }

  static async saveCardsTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_cards',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveCardsTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 14. CTA (CALL TO ACTION)
  // ==========================================

  static async getCta() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_cta'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getCta:', error);
      throw error;
    }
  }

  static async saveCta(ctaData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_cta',
        ctaData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveCta:', error);
      throw error;
    }
  }

  static async getCtaTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_cta'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getCtaTheme:', error);
      throw error;
    }
  }

  static async saveCtaTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_cta',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveCtaTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // 15. WHY INDEORA
  // ==========================================

  static async getWhy() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_why'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getWhy:', error);
      throw error;
    }
  }

  static async saveWhy(whyData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_why',
        whyData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveWhy:', error);
      throw error;
    }
  }

  static async getWhyTheme() {
    try {
      return await this.getSetting(
        'page_cerfs_volants_theme_why'
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getWhyTheme:', error);
      throw error;
    }
  }

  static async saveWhyTheme(themeData) {
    try {
      return await this.saveSetting(
        'page_cerfs_volants_theme_why',
        themeData
      );
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveWhyTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // ARTICLES SECTION
  // ==========================================

  static async getArticles() {
    try {
      return await this.getSetting('page_cerfs_volants_articles');
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getArticles:', error);
      throw error;
    }
  }

  static async saveArticles(articlesData) {
    try {
      return await this.saveSetting('page_cerfs_volants_articles', articlesData);
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveArticles:', error);
      throw error;
    }
  }

  static async getArticlesTheme() {
    try {
      return await this.getSetting('page_cerfs_volants_theme_articles');
    } catch (error) {
      console.error('Error in CerfsVolantsModel.getArticlesTheme:', error);
      throw error;
    }
  }

  static async saveArticlesTheme(themeData) {
    try {
      return await this.saveSetting('page_cerfs_volants_theme_articles', themeData);
    } catch (error) {
      console.error('Error in CerfsVolantsModel.saveArticlesTheme:', error);
      throw error;
    }
  }

  // ==========================================
  // BULK GET ALL SETTINGS FOR SERVER PAGE
  // ==========================================

  static async getAllPageSettings() {
    try {
      const [rows] = await pool.execute(
        "SELECT setting_key, setting_value FROM settings WHERE setting_key LIKE 'page_cerfs_volants_%'"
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
      console.error(
        'Error in CerfsVolantsModel.getAllPageSettings:',
        error
      );
      throw error;
    }
  }
}

export default CerfsVolantsModel;
    