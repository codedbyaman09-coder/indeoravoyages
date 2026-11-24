import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import FooterModel from '../models/Footer.js';

export class FooterAdminController {
  // ==========================================
  // COMMON CONTROLLER HELPERS
  // ==========================================
  static async fetchSection(method, errorMessage) {
    try {
      const data = await FooterModel[method]();
      return NextResponse.json({
        success: true,
        data
      });
    } catch (error) {
      console.error(`Controller error in ${method}:`, error);
      return NextResponse.json(
        {
          success: false,
          message: errorMessage
        },
        { status: 500 }
      );
    }
  }

  static async updateSection(request, method, successMessage, errorMessage) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          {
            success: false,
            message: 'Invalid payload'
          },
          { status: 400 }
        );
      }

      await FooterModel[method](body);

      try {
        revalidatePath('/', 'layout');
        revalidatePath('/');
        revalidatePath('/destinations');
        revalidatePath('/voyages');
        revalidatePath('/inspirations');
        revalidatePath('/conseils-pratiques');
        revalidatePath('/conditions-de-voyage');
        revalidatePath('/faq');
        revalidatePath('/plan-du-site');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: successMessage,
        data: body
      });
    } catch (error) {
      console.error(`Controller error in ${method}:`, error);
      return NextResponse.json(
        {
          success: false,
          message: errorMessage
        },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 1. COLUMN 1: BRAND STORY / INTRO
  // ==========================================
  static async getMain() {
    return this.fetchSection('getMain', 'Failed to retrieve footer main content');
  }

  static async updateMain(request) {
    return this.updateSection(
      request,
      'saveMain',
      'Footer main brand story saved successfully',
      'Failed to update footer main brand story'
    );
  }

  // ==========================================
  // 2. COLUMN 2: EXPLORER
  // ==========================================
  static async getExplore() {
    return this.fetchSection('getExplore', 'Failed to retrieve explorer links');
  }

  static async updateExplore(request) {
    return this.updateSection(
      request,
      'saveExplore',
      'Explorer column saved successfully',
      'Failed to update explorer column'
    );
  }

  // ==========================================
  // 3. COLUMN 3: PRÉPARER VOTRE VOYAGE
  // ==========================================
  static async getPrepare() {
    return this.fetchSection('getPrepare', 'Failed to retrieve prepare column links');
  }

  static async updatePrepare(request) {
    return this.updateSection(
      request,
      'savePrepare',
      'Prepare column saved successfully',
      'Failed to update prepare column'
    );
  }

  // ==========================================
  // 4. COLUMN 4: CONTACT & PARLONS DE VOTRE PROJET
  // ==========================================
  static async getContact() {
    return this.fetchSection('getContact', 'Failed to retrieve contact section');
  }

  static async updateContact(request) {
    return this.updateSection(
      request,
      'saveContact',
      'Contact section saved successfully',
      'Failed to update contact section'
    );
  }

  // ==========================================
  // 5. RECOGNITION ROW (BADGES)
  // ==========================================
  static async getBadges() {
    return this.fetchSection('getBadges', 'Failed to retrieve badges section');
  }

  static async updateBadges(request) {
    return this.updateSection(
      request,
      'saveBadges',
      'Badges row saved successfully',
      'Failed to update badges row'
    );
  }

  // ==========================================
  // 6. BOTTOM ROW & CREDITS
  // ==========================================
  static async getBottom() {
    return this.fetchSection('getBottom', 'Failed to retrieve bottom section');
  }

  static async updateBottom(request) {
    return this.updateSection(
      request,
      'saveBottom',
      'Bottom section saved successfully',
      'Failed to update bottom section'
    );
  }

  // ==========================================
  // 7. THEME & STYLES
  // ==========================================
  static async getTheme() {
    return this.fetchSection('getTheme', 'Failed to retrieve footer theme');
  }

  static async updateTheme(request) {
    return this.updateSection(
      request,
      'saveTheme',
      'Footer theme saved successfully',
      'Failed to update footer theme'
    );
  }

  // ==========================================
  // 8. ALL DATA (FOR ADMIN OR PUBLIC API)
  // ==========================================
  static async getAll() {
    try {
      const data = await FooterModel.getAllFooterData();
      return NextResponse.json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Controller error in getAllFooterData:', error);
      return NextResponse.json(
        {
          success: false,
          message: 'Failed to retrieve footer data'
        },
        { status: 500 }
      );
    }
  }
}

