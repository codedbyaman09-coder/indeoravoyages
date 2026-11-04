import pool from '../config/database.js';

class SurLesPasBouddhaTripModel {
  static async getHero() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getHero:', error);
      throw error;
    }
  }

  static async saveHero(heroData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_hero';
      const val = typeof heroData === 'object' && heroData !== null ? JSON.stringify(heroData) : heroData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveHero:', error);
      throw error;
    }
  }

  static async getHeroTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_hero']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getHeroTheme:', error);
      throw error;
    }
  }

  static async saveHeroTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_hero';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveHeroTheme:', error);
      throw error;
    }
  }

  static async getPostage() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getPostage:', error);
      throw error;
    }
  }

  static async savePostage(postageData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_postage';
      const val = typeof postageData === 'object' && postageData !== null ? JSON.stringify(postageData) : postageData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.savePostage:', error);
      throw error;
    }
  }

  static async getPostageTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_postage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getPostageTheme:', error);
      throw error;
    }
  }

  static async savePostageTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_postage';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.savePostageTheme:', error);
      throw error;
    }
  }

  static async getFacts() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_facts']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getFacts:', error);
      throw error;
    }
  }

  static async saveFacts(factsData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_facts';
      const val = typeof factsData === 'object' && factsData !== null ? JSON.stringify(factsData) : factsData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveFacts:', error);
      throw error;
    }
  }

  static async getFactsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_facts']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getFactsTheme:', error);
      throw error;
    }
  }

  static async saveFactsTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_facts';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveFactsTheme:', error);
      throw error;
    }
  }

  static async getChapters() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_chapters']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getChapters:', error);
      throw error;
    }
  }

  static async saveChapters(chaptersData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_chapters';
      const val = typeof chaptersData === 'object' && chaptersData !== null ? JSON.stringify(chaptersData) : chaptersData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveChapters:', error);
      throw error;
    }
  }

  static async getChaptersTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_chapters']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getChaptersTheme:', error);
      throw error;
    }
  }

  static async saveChaptersTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_chapters';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveChaptersTheme:', error);
      throw error;
    }
  }

  static async getHighlights() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_highlights']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getHighlights:', error);
      throw error;
    }
  }

  static async saveHighlights(highlightsData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_highlights';
      const val = typeof highlightsData === 'object' && highlightsData !== null ? JSON.stringify(highlightsData) : highlightsData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveHighlights:', error);
      throw error;
    }
  }

  static async getHighlightsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_highlights']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getHighlightsTheme:', error);
      throw error;
    }
  }

  static async saveHighlightsTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_highlights';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveHighlightsTheme:', error);
      throw error;
    }
  }

  static async getFilVoyage() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_fil_voyage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getFilVoyage:', error);
      throw error;
    }
  }

  static async saveFilVoyage(filData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_fil_voyage';
      const val = typeof filData === 'object' && filData !== null ? JSON.stringify(filData) : filData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveFilVoyage:', error);
      throw error;
    }
  }

  static async getFilVoyageTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_fil_voyage']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getFilVoyageTheme:', error);
      throw error;
    }
  }

  static async saveFilVoyageTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_fil_voyage';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveFilVoyageTheme:', error);
      throw error;
    }
  }

  static async getRythme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_rythme']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getRythme:', error);
      throw error;
    }
  }

  static async saveRythme(rythmeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_rythme';
      const val = typeof rythmeData === 'object' && rythmeData !== null ? JSON.stringify(rythmeData) : rythmeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveRythme:', error);
      throw error;
    }
  }

  static async getRythmeTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_rythme']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getRythmeTheme:', error);
      throw error;
    }
  }

  static async saveRythmeTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_rythme';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveRythmeTheme:', error);
      throw error;
    }
  }

  static async getReadingAdvice() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_reading_advice']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getReadingAdvice:', error);
      throw error;
    }
  }

  static async saveReadingAdvice(adviceData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_reading_advice';
      const val = typeof adviceData === 'object' && adviceData !== null ? JSON.stringify(adviceData) : adviceData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveReadingAdvice:', error);
      throw error;
    }
  }

  static async getReadingAdviceTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_advice']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getReadingAdviceTheme:', error);
      throw error;
    }
  }

  static async saveReadingAdviceTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_advice';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveReadingAdviceTheme:', error);
      throw error;
    }
  }

  static async getProgramme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_programme']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getProgramme:', error);
      throw error;
    }
  }

  static async saveProgramme(programmeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_programme';
      const val = typeof programmeData === 'object' && programmeData !== null ? JSON.stringify(programmeData) : programmeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveProgramme:', error);
      throw error;
    }
  }

  static async getProgrammeTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_programme']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getProgrammeTheme:', error);
      throw error;
    }
  }

  static async saveProgrammeTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_programme';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveProgrammeTheme:', error);
      throw error;
    }
  }

  static async getOrganisation() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_organisation']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getOrganisation:', error);
      throw error;
    }
  }

  static async saveOrganisation(organisationData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_organisation';
      const val = typeof organisationData === 'object' && organisationData !== null ? JSON.stringify(organisationData) : organisationData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveOrganisation:', error);
      throw error;
    }
  }

  static async getOrganisationTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_organisation']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getOrganisationTheme:', error);
      throw error;
    }
  }

  static async saveOrganisationTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_organisation';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveOrganisationTheme:', error);
      throw error;
    }
  }

  static async getLogistics() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_logistics']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getLogistics:', error);
      throw error;
    }
  }

  static async saveLogistics(logisticsData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_logistics';
      const val = typeof logisticsData === 'object' && logisticsData !== null ? JSON.stringify(logisticsData) : logisticsData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveLogistics:', error);
      throw error;
    }
  }

  static async getLogisticsTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_logistics']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getLogisticsTheme:', error);
      throw error;
    }
  }

  static async saveLogisticsTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_logistics';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveLogisticsTheme:', error);
      throw error;
    }
  }

  static async getFaq() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_faq']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getFaq:', error);
      throw error;
    }
  }

  static async saveFaq(faqData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_faq';
      const val = typeof faqData === 'object' && faqData !== null ? JSON.stringify(faqData) : faqData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveFaq:', error);
      throw error;
    }
  }

  static async getFaqTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_faq']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getFaqTheme:', error);
      throw error;
    }
  }

  static async saveFaqTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_faq';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveFaqTheme:', error);
      throw error;
    }
  }

  static async getRelatedJourneys() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_related_journeys']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getRelatedJourneys:', error);
      throw error;
    }
  }

  static async saveRelatedJourneys(journeysData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_related_journeys';
      const val = typeof journeysData === 'object' && journeysData !== null ? JSON.stringify(journeysData) : journeysData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveRelatedJourneys:', error);
      throw error;
    }
  }

  static async getRelatedJourneysTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_related_journeys']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getRelatedJourneysTheme:', error);
      throw error;
    }
  }

  static async saveRelatedJourneysTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_related_journeys';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveRelatedJourneysTheme:', error);
      throw error;
    }
  }

  static async getCta() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_cta']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getCta:', error);
      throw error;
    }
  }

  static async saveCta(ctaData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_cta';
      const val = typeof ctaData === 'object' && ctaData !== null ? JSON.stringify(ctaData) : ctaData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveCta:', error);
      throw error;
    }
  }

  static async getCtaTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_cta']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getCtaTheme:', error);
      throw error;
    }
  }

  static async saveCtaTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_cta';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveCtaTheme:', error);
      throw error;
    }
  }

  static async getWhyIndeora() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_why_indeora']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getWhyIndeora:', error);
      throw error;
    }
  }

  static async saveWhyIndeora(whyData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_why_indeora';
      const val = typeof whyData === 'object' && whyData !== null ? JSON.stringify(whyData) : whyData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveWhyIndeora:', error);
      throw error;
    }
  }

  static async getWhyIndeoraTheme() {
    try {
      const [rows] = await pool.execute(
        'SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1',
        ['circuit_sur_les_pas_bouddha_theme_why_indeora']
      );
      if (rows && rows.length > 0) {
        const val = rows[0].setting_value;
        return typeof val === 'string' ? JSON.parse(val) : val;
      }
      return null;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.getWhyIndeoraTheme:', error);
      throw error;
    }
  }

  static async saveWhyIndeoraTheme(themeData) {
    try {
      const key = 'circuit_sur_les_pas_bouddha_theme_why_indeora';
      const val = typeof themeData === 'object' && themeData !== null ? JSON.stringify(themeData) : themeData;
      await pool.execute(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, val, val]
      );
      return true;
    } catch (error) {
      console.error('Error in SurLesPasBouddhaTripModel.saveWhyIndeoraTheme:', error);
      throw error;
    }
  }
}

export default SurLesPasBouddhaTripModel;
