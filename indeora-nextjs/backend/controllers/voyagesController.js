import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import VoyagesModel from '../models/Voyages.js';

export class VoyagesAdminController {
  // ==========================================
  // 1. HERO SECTION
  // ==========================================
  static async getHero() {
    try {
      const hero = await VoyagesModel.getHero();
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

      await VoyagesModel.saveHero(body);

      try {
        revalidatePath('/voyages');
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
      const theme = await VoyagesModel.getHeroTheme();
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

      await VoyagesModel.saveHeroTheme(body);

      try {
        revalidatePath('/voyages');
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
  // 2. INTRO SECTION ("Tout commence par votre rythme.")
  // ==========================================
  static async getIntro() {
    try {
      const intro = await VoyagesModel.getIntro();
      return NextResponse.json({
        success: true,
        data: intro
      });
    } catch (error) {
      console.error('Controller error in getIntro:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching intro data' },
        { status: 500 }
      );
    }
  }

  static async updateIntro(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await VoyagesModel.saveIntro(body);

      try {
        revalidatePath('/voyages');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Intro section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateIntro:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating intro data' },
        { status: 500 }
      );
    }
  }

  static async getIntroTheme() {
    try {
      const theme = await VoyagesModel.getIntroTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getIntroTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching intro theme' },
        { status: 500 }
      );
    }
  }

  static async updateIntroTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await VoyagesModel.saveIntroTheme(body);

      try {
        revalidatePath('/voyages');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Intro theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateIntroTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating intro theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 3. SHOWCASE / CAROUSEL COLLECTION SECTION
  // ==========================================
  static async getShowcase() {
    try {
      const data = await VoyagesModel.getShowcase();
      return NextResponse.json({
        success: true,
        data: data
      });
    } catch (error) {
      console.error('Controller error in getShowcase:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching showcase data' },
        { status: 500 }
      );
    }
  }

  static async updateShowcase(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await VoyagesModel.saveShowcase(body);

      try {
        revalidatePath('/voyages');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Showcase section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateShowcase:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating showcase data' },
        { status: 500 }
      );
    }
  }

  static async getShowcaseTheme() {
    try {
      const theme = await VoyagesModel.getShowcaseTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getShowcaseTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching showcase theme' },
        { status: 500 }
      );
    }
  }

  static async updateShowcaseTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await VoyagesModel.saveShowcaseTheme(body);

      try {
        revalidatePath('/voyages');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Showcase theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateShowcaseTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating showcase theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 4. REGIONS SECTION (Nord, Sud, Himalaya, Gange)
  // ==========================================
  static async getRegions() {
    try {
      const data = await VoyagesModel.getRegions();
      return NextResponse.json({
        success: true,
        data: data
      });
    } catch (error) {
      console.error('Controller error in getRegions:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching regions data' },
        { status: 500 }
      );
    }
  }

  static async updateRegions(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await VoyagesModel.saveRegions(body);

      try {
        revalidatePath('/voyages');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Regions section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRegions:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating regions data' },
        { status: 500 }
      );
    }
  }

  static async getRegionsTheme() {
    try {
      const theme = await VoyagesModel.getRegionsTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getRegionsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching regions theme' },
        { status: 500 }
      );
    }
  }

  static async updateRegionsTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await VoyagesModel.saveRegionsTheme(body);

      try {
        revalidatePath('/voyages');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Regions theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRegionsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating regions theme' },
        { status: 500 }
      );
    }
  }

  // ==========================================
  // 5. CTA SECTION (Votre histoire reste à écrire)
  // ==========================================
  static async getCta() {
    try {
      const data = await VoyagesModel.getCta();
      return NextResponse.json({
        success: true,
        data: data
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

      await VoyagesModel.saveCta(body);

      try {
        revalidatePath('/voyages');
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

  // ==========================================
  // 6. WHY INDEORA SECTION (Pourquoi voyager avec Indeora)
  // ==========================================
  static async getWhy() {
    try {
      const data = await VoyagesModel.getWhy();
      return NextResponse.json({
        success: true,
        data: data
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

      await VoyagesModel.saveWhy(body);

      try {
        revalidatePath('/voyages');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Why Indeora section updated successfully',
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
}

export default VoyagesAdminController;

