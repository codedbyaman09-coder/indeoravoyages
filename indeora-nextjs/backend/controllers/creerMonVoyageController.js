import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import CreerMonVoyageModel from '../models/CreerMonVoyage.js';

export class CreerMonVoyageAdminController {

  // ==========================================
  // CONTACTS SECTION
  // ==========================================
  static async getContacts() {
    try {
      const data = await CreerMonVoyageModel.getContacts();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getContacts:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching contacts' }, { status: 500 });
    }
  }

  static async updateContacts(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await CreerMonVoyageModel.saveContacts(body);
      try { revalidatePath('/creer-mon-voyage'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Contacts updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateContacts:', error);
      return NextResponse.json({ success: false, message: 'Server error updating contacts' }, { status: 500 });
    }
  }

  static async getContactsTheme() {
    try {
      const data = await CreerMonVoyageModel.getContactsTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getContactsTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching contacts theme' }, { status: 500 });
    }
  }

  static async updateContactsTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await CreerMonVoyageModel.saveContactsTheme(body);
      try { revalidatePath('/creer-mon-voyage'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Contacts theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateContactsTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating contacts theme' }, { status: 500 });
    }
  }

  // ==========================================
  // ENQUIRY SECTION
  // ==========================================
  static async getEnquiry() {
    try {
      const data = await CreerMonVoyageModel.getEnquiry();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getEnquiry:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching enquiry' }, { status: 500 });
    }
  }

  static async updateEnquiry(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await CreerMonVoyageModel.saveEnquiry(body);
      try { revalidatePath('/creer-mon-voyage'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Enquiry updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateEnquiry:', error);
      return NextResponse.json({ success: false, message: 'Server error updating enquiry' }, { status: 500 });
    }
  }

  static async getEnquiryTheme() {
    try {
      const data = await CreerMonVoyageModel.getEnquiryTheme();
      return NextResponse.json({ success: true, data });
    } catch (error) {
      console.error('Controller error in getEnquiryTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error fetching enquiry theme' }, { status: 500 });
    }
  }

  static async updateEnquiryTheme(request) {
    try {
      const body = await request.json();
      if (!body) return NextResponse.json({ success: false, message: 'Invalid payload' }, { status: 400 });
      await CreerMonVoyageModel.saveEnquiryTheme(body);
      try { revalidatePath('/creer-mon-voyage'); } catch (err) { console.error('Revalidation error:', err); }
      return NextResponse.json({ success: true, message: 'Enquiry theme updated successfully', data: body });
    } catch (error) {
      console.error('Controller error in updateEnquiryTheme:', error);
      return NextResponse.json({ success: false, message: 'Server error updating enquiry theme' }, { status: 500 });
    }
  }

  // ==========================================
  // 1. HERO SECTION
  // ==========================================
  static async getHero() {
    try {
      const hero = await CreerMonVoyageModel.getHero();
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

      await CreerMonVoyageModel.saveHero(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getHeroTheme();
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

      await CreerMonVoyageModel.saveHeroTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const postage = await CreerMonVoyageModel.getPostage();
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

      await CreerMonVoyageModel.savePostage(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getPostageTheme();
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

      await CreerMonVoyageModel.savePostageTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const nav = await CreerMonVoyageModel.getNav();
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

      await CreerMonVoyageModel.saveNav(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getNavTheme();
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

      await CreerMonVoyageModel.saveNavTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const region = await CreerMonVoyageModel.getRegion();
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

      await CreerMonVoyageModel.saveRegion(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getRegionTheme();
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

      await CreerMonVoyageModel.saveRegionTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const geographie = await CreerMonVoyageModel.getGeographie();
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

      await CreerMonVoyageModel.saveGeographie(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getGeographieTheme();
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

      await CreerMonVoyageModel.saveGeographieTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const histoire = await CreerMonVoyageModel.getHistoire();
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

      await CreerMonVoyageModel.saveHistoire(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getHistoireTheme();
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

      await CreerMonVoyageModel.saveHistoireTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const lieux = await CreerMonVoyageModel.getLieux();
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

      await CreerMonVoyageModel.saveLieux(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getLieuxTheme();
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

      await CreerMonVoyageModel.saveLieuxTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const header = await CreerMonVoyageModel.getTripsHeader();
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

      await CreerMonVoyageModel.saveTripsHeader(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getTripsHeaderTheme();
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

      await CreerMonVoyageModel.saveTripsHeaderTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const saveurs = await CreerMonVoyageModel.getSaveurs();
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

      await CreerMonVoyageModel.saveSaveurs(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getSaveursTheme();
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

      await CreerMonVoyageModel.saveSaveursTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const vieLocale = await CreerMonVoyageModel.getVieLocale();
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

      await CreerMonVoyageModel.saveVieLocale(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getVieLocaleTheme();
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

      await CreerMonVoyageModel.saveVieLocaleTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const preparer = await CreerMonVoyageModel.getPreparer();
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

      await CreerMonVoyageModel.savePreparer(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getPreparerTheme();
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

      await CreerMonVoyageModel.savePreparerTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const reperes = await CreerMonVoyageModel.getReperes();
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

      await CreerMonVoyageModel.saveReperes(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getReperesTheme();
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

      await CreerMonVoyageModel.saveReperesTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const cards = await CreerMonVoyageModel.getCards();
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

      await CreerMonVoyageModel.saveCards(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getCardsTheme();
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

      await CreerMonVoyageModel.saveCardsTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const cta = await CreerMonVoyageModel.getCta();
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

      await CreerMonVoyageModel.saveCta(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getCtaTheme();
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

      await CreerMonVoyageModel.saveCtaTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const why = await CreerMonVoyageModel.getWhy();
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

      await CreerMonVoyageModel.saveWhy(body);

      try {
        revalidatePath('/creer-mon-voyage');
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
      const theme = await CreerMonVoyageModel.getWhyTheme();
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

      await CreerMonVoyageModel.saveWhyTheme(body);

      try {
        revalidatePath('/creer-mon-voyage');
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

export default CreerMonVoyageAdminController;
