import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import HimalayaLadakhModel from '../models/HimalayaLadakh.js';

export class HimalayaLadakhAdminController {
  // ==========================================
  // 1. HERO SECTION
  // ==========================================
  static async getHero() {
    try {
      const hero = await HimalayaLadakhModel.getHero();
      return NextResponse.json({
        success: true,
        data: hero
      });
    } catch (error) {
      console.error('Controller error in getHero:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching hero data' },
        { status: 500 }
      );
    }
  }

  static async updateHero(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveHero(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Hero section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateHero:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating hero data' },
        { status: 500 }
      );
    }
  }

  static async getHeroTheme() {
    try {
      const theme = await HimalayaLadakhModel.getHeroTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getHeroTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching hero theme' },
        { status: 500 }
      );
    }
  }

  static async updateHeroTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveHeroTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Hero theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateHeroTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating hero theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 2. POSTAGE SECTION
  // ==========================================
  static async getPostage() {
    try {
      const postage = await HimalayaLadakhModel.getPostage();
      return NextResponse.json({
        success: true,
        data: postage
      });
    } catch (error) {
      console.error('Controller error in getPostage:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching postage data' },
        { status: 500 }
      );
    }
  }

  static async updatePostage(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.savePostage(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Postage section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updatePostage:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating postage data' },
        { status: 500 }
      );
    }
  }

  static async getPostageTheme() {
    try {
      const theme = await HimalayaLadakhModel.getPostageTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getPostageTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching postage theme' },
        { status: 500 }
      );
    }
  }

  static async updatePostageTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.savePostageTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Postage theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updatePostageTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating postage theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 3. NAVIGATION (READING INDEX)
  // ==========================================
  static async getNav() {
    try {
      const nav = await HimalayaLadakhModel.getNav();
      return NextResponse.json({
        success: true,
        data: nav
      });
    } catch (error) {
      console.error('Controller error in getNav:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching nav data' },
        { status: 500 }
      );
    }
  }

  static async updateNav(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveNav(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Navigation links updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateNav:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating nav data' },
        { status: 500 }
      );
    }
  }

  static async getNavTheme() {
    try {
      const theme = await HimalayaLadakhModel.getNavTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getNavTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching nav theme' },
        { status: 500 }
      );
    }
  }

  static async updateNavTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveNavTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Navigation theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateNavTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating nav theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 4. REGION (COMPRENDRE)
  // ==========================================
  static async getRegion() {
    try {
      const region = await HimalayaLadakhModel.getRegion();
      return NextResponse.json({
        success: true,
        data: region
      });
    } catch (error) {
      console.error('Controller error in getRegion:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching region data' },
        { status: 500 }
      );
    }
  }

  static async updateRegion(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveRegion(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Region section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRegion:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating region data' },
        { status: 500 }
      );
    }
  }

  static async getRegionTheme() {
    try {
      const theme = await HimalayaLadakhModel.getRegionTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getRegionTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching region theme' },
        { status: 500 }
      );
    }
  }

  static async updateRegionTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveRegionTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Region theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRegionTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating region theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 5. GEOGRAPHIE
  // ==========================================
  static async getGeographie() {
    try {
      const geographie = await HimalayaLadakhModel.getGeographie();
      return NextResponse.json({
        success: true,
        data: geographie
      });
    } catch (error) {
      console.error('Controller error in getGeographie:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching geographie data' },
        { status: 500 }
      );
    }
  }

  static async updateGeographie(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveGeographie(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Geographie section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateGeographie:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating geographie data' },
        { status: 500 }
      );
    }
  }

  static async getGeographieTheme() {
    try {
      const theme = await HimalayaLadakhModel.getGeographieTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getGeographieTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching geographie theme' },
        { status: 500 }
      );
    }
  }

  static async updateGeographieTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveGeographieTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Geographie theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateGeographieTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating geographie theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 6. HISTOIRE
  // ==========================================
  static async getHistoire() {
    try {
      const histoire = await HimalayaLadakhModel.getHistoire();
      return NextResponse.json({
        success: true,
        data: histoire
      });
    } catch (error) {
      console.error('Controller error in getHistoire:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching histoire data' },
        { status: 500 }
      );
    }
  }

  static async updateHistoire(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveHistoire(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Histoire section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateHistoire:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating histoire data' },
        { status: 500 }
      );
    }
  }

  static async getHistoireTheme() {
    try {
      const theme = await HimalayaLadakhModel.getHistoireTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getHistoireTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching histoire theme' },
        { status: 500 }
      );
    }
  }

  static async updateHistoireTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveHistoireTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Histoire theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateHistoireTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating histoire theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 7. LIEUX (PLACES TO VISIT)
  // ==========================================
  static async getLieux() {
    try {
      const lieux = await HimalayaLadakhModel.getLieux();
      return NextResponse.json({
        success: true,
        data: lieux
      });
    } catch (error) {
      console.error('Controller error in getLieux:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching lieux data' },
        { status: 500 }
      );
    }
  }

  static async updateLieux(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveLieux(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Lieux section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateLieux:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating lieux data' },
        { status: 500 }
      );
    }
  }

  static async getLieuxTheme() {
    try {
      const theme = await HimalayaLadakhModel.getLieuxTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getLieuxTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching lieux theme' },
        { status: 500 }
      );
    }
  }

  static async updateLieuxTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveLieuxTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Lieux theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateLieuxTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating lieux theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 8. TRIPS HEADER
  // ==========================================
  static async getTripsHeader() {
    try {
      const header = await HimalayaLadakhModel.getTripsHeader();
      return NextResponse.json({
        success: true,
        data: header
      });
    } catch (error) {
      console.error('Controller error in getTripsHeader:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching trips header data' },
        { status: 500 }
      );
    }
  }

  static async updateTripsHeader(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveTripsHeader(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Trips header updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateTripsHeader:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating trips header data' },
        { status: 500 }
      );
    }
  }

  static async getTripsHeaderTheme() {
    try {
      const theme = await HimalayaLadakhModel.getTripsHeaderTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getTripsHeaderTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching trips header theme' },
        { status: 500 }
      );
    }
  }

  static async updateTripsHeaderTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveTripsHeaderTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Trips header theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateTripsHeaderTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating trips header theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 9. SAVEURS
  // ==========================================
  static async getSaveurs() {
    try {
      const saveurs = await HimalayaLadakhModel.getSaveurs();
      return NextResponse.json({
        success: true,
        data: saveurs
      });
    } catch (error) {
      console.error('Controller error in getSaveurs:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching saveurs data' },
        { status: 500 }
      );
    }
  }

  static async updateSaveurs(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveSaveurs(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Saveurs section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateSaveurs:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating saveurs data' },
        { status: 500 }
      );
    }
  }

  static async getSaveursTheme() {
    try {
      const theme = await HimalayaLadakhModel.getSaveursTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getSaveursTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching saveurs theme' },
        { status: 500 }
      );
    }
  }

  static async updateSaveursTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveSaveursTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Saveurs theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateSaveursTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating saveurs theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 10. VIE LOCALE
  // ==========================================
  static async getVieLocale() {
    try {
      const vieLocale = await HimalayaLadakhModel.getVieLocale();
      return NextResponse.json({
        success: true,
        data: vieLocale
      });
    } catch (error) {
      console.error('Controller error in getVieLocale:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching vie locale data' },
        { status: 500 }
      );
    }
  }

  static async updateVieLocale(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveVieLocale(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Vie locale section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateVieLocale:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating vie locale data' },
        { status: 500 }
      );
    }
  }

  static async getVieLocaleTheme() {
    try {
      const theme = await HimalayaLadakhModel.getVieLocaleTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getVieLocaleTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching vie locale theme' },
        { status: 500 }
      );
    }
  }

  static async updateVieLocaleTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveVieLocaleTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Vie locale theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateVieLocaleTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating vie locale theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 11. PREPARER
  // ==========================================
  static async getPreparer() {
    try {
      const preparer = await HimalayaLadakhModel.getPreparer();
      return NextResponse.json({
        success: true,
        data: preparer
      });
    } catch (error) {
      console.error('Controller error in getPreparer:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching preparer data' },
        { status: 500 }
      );
    }
  }

  static async updatePreparer(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.savePreparer(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Preparer section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updatePreparer:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating preparer data' },
        { status: 500 }
      );
    }
  }

  static async getPreparerTheme() {
    try {
      const theme = await HimalayaLadakhModel.getPreparerTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getPreparerTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching preparer theme' },
        { status: 500 }
      );
    }
  }

  static async updatePreparerTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.savePreparerTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Preparer theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updatePreparerTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating preparer theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 12. REPERES (SOURCES & GUIDES)
  // ==========================================
  static async getReperes() {
    try {
      const reperes = await HimalayaLadakhModel.getReperes();
      return NextResponse.json({
        success: true,
        data: reperes
      });
    } catch (error) {
      console.error('Controller error in getReperes:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching reperes data' },
        { status: 500 }
      );
    }
  }

  static async updateReperes(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveReperes(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Reperes section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateReperes:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating reperes data' },
        { status: 500 }
      );
    }
  }

  static async getReperesTheme() {
    try {
      const theme = await HimalayaLadakhModel.getReperesTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getReperesTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching reperes theme' },
        { status: 500 }
      );
    }
  }

  static async updateReperesTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveReperesTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Reperes theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateReperesTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating reperes theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 13. CARDS (IDEES DE VOYAGE)
  // ==========================================
  static async getCards() {
    try {
      const cards = await HimalayaLadakhModel.getCards();
      return NextResponse.json({
        success: true,
        data: cards
      });
    } catch (error) {
      console.error('Controller error in getCards:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching cards data' },
        { status: 500 }
      );
    }
  }

  static async updateCards(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveCards(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Cards updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateCards:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating cards data' },
        { status: 500 }
      );
    }
  }

  static async getCardsTheme() {
    try {
      const theme = await HimalayaLadakhModel.getCardsTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getCardsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching cards theme' },
        { status: 500 }
      );
    }
  }

  static async updateCardsTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveCardsTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Cards theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateCardsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating cards theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 14. CTA (CALL TO ACTION)
  // ==========================================
  static async getCta() {
    try {
      const cta = await HimalayaLadakhModel.getCta();
      return NextResponse.json({
        success: true,
        data: cta
      });
    } catch (error) {
      console.error('Controller error in getCta:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching cta data' },
        { status: 500 }
      );
    }
  }

  static async updateCta(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveCta(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'CTA section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateCta:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating cta data' },
        { status: 500 }
      );
    }
  }

  static async getCtaTheme() {
    try {
      const theme = await HimalayaLadakhModel.getCtaTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getCtaTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching cta theme' },
        { status: 500 }
      );
    }
  }

  static async updateCtaTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveCtaTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'CTA theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateCtaTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating cta theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 15. WHY INDEORA
  // ==========================================
  static async getWhy() {
    try {
      const why = await HimalayaLadakhModel.getWhy();
      return NextResponse.json({
        success: true,
        data: why
      });
    } catch (error) {
      console.error('Controller error in getWhy:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching why data' },
        { status: 500 }
      );
    }
  }

  static async updateWhy(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveWhy(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Why section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateWhy:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating why data' },
        { status: 500 }
      );
    }
  }

  static async getWhyTheme() {
    try {
      const theme = await HimalayaLadakhModel.getWhyTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getWhyTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching why theme' },
        { status: 500 }
      );
    }
  }

  static async updateWhyTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await HimalayaLadakhModel.saveWhyTheme(body);

      try {
        revalidatePath('/himalaya-ladakh');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Why theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateWhyTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating why theme' },
        { status: 500 }
      );
    }
  }
}

export default HimalayaLadakhAdminController;
