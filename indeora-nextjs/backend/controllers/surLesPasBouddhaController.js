import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import SurLesPasBouddhaTripModel from '../models/SurLesPasBouddhaTrip.js';

export class SurLesPasBouddhaAdminController {
  // GET /api/admin/sur-les-pas-bouddha/hero
  static async getHero() {
    try {
      const hero = await SurLesPasBouddhaTripModel.getHero();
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

  // POST /api/admin/sur-les-pas-bouddha/hero
  static async updateHero(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveHero(body);

      // Revalidate frontend pages
      try {
        revalidatePath('/sur-les-pas-bouddha');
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

  // GET /api/admin/sur-les-pas-bouddha/hero-theme
  static async getHeroTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getHeroTheme();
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

  // POST /api/admin/sur-les-pas-bouddha/hero-theme
  static async updateHeroTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveHeroTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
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

  // GET /api/admin/sur-les-pas-bouddha/postage
  static async getPostage() {
    try {
      const postage = await SurLesPasBouddhaTripModel.getPostage();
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

  // POST /api/admin/sur-les-pas-bouddha/postage
  static async updatePostage(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.savePostage(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Signature section updated successfully',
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

  // GET /api/admin/sur-les-pas-bouddha/postage-theme
  static async getPostageTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getPostageTheme();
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

  // POST /api/admin/sur-les-pas-bouddha/postage-theme
  static async updatePostageTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.savePostageTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Signature theme updated successfully',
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

  // GET /api/admin/sur-les-pas-bouddha/facts
  static async getFacts() {
    try {
      const facts = await SurLesPasBouddhaTripModel.getFacts();
      return NextResponse.json({
        success: true,
        data: facts
      });
    } catch (error) {
      console.error('Controller error in getFacts:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching facts data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/facts
  static async updateFacts(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveFacts(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Facts section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateFacts:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating facts data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/facts-theme
  static async getFactsTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getFactsTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getFactsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching facts theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/facts-theme
  static async updateFactsTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveFactsTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Facts theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateFactsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating facts theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/chapters
  static async getChapters() {
    try {
      const chapters = await SurLesPasBouddhaTripModel.getChapters();
      return NextResponse.json({
        success: true,
        data: chapters
      });
    } catch (error) {
      console.error('Controller error in getChapters:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching chapters data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/chapters
  static async updateChapters(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveChapters(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Chapters section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateChapters:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating chapters data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/chapters-theme
  static async getChaptersTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getChaptersTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getChaptersTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching chapters theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/chapters-theme
  static async updateChaptersTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveChaptersTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Chapters theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateChaptersTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating chapters theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/highlights
  static async getHighlights() {
    try {
      const highlights = await SurLesPasBouddhaTripModel.getHighlights();
      return NextResponse.json({
        success: true,
        data: highlights
      });
    } catch (error) {
      console.error('Controller error in getHighlights:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching highlights data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/highlights
  static async updateHighlights(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveHighlights(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Highlights section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateHighlights:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating highlights data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/highlights-theme
  static async getHighlightsTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getHighlightsTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getHighlightsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching highlights theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/highlights-theme
  static async updateHighlightsTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveHighlightsTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Highlights theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateHighlightsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating highlights theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/fil-voyage
  static async getFilVoyage() {
    try {
      const filVoyage = await SurLesPasBouddhaTripModel.getFilVoyage();
      return NextResponse.json({
        success: true,
        data: filVoyage
      });
    } catch (error) {
      console.error('Controller error in getFilVoyage:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching fil voyage data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/fil-voyage
  static async updateFilVoyage(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveFilVoyage(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Fil du voyage section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateFilVoyage:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating fil voyage data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/fil-voyage-theme
  static async getFilVoyageTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getFilVoyageTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getFilVoyageTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching fil voyage theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/fil-voyage-theme
  static async updateFilVoyageTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveFilVoyageTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Fil du voyage theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateFilVoyageTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating fil voyage theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/rythme
  static async getRythme() {
    try {
      const rythme = await SurLesPasBouddhaTripModel.getRythme();
      return NextResponse.json({
        success: true,
        data: rythme
      });
    } catch (error) {
      console.error('Controller error in getRythme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching rythme data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/rythme
  static async updateRythme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveRythme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Rythme section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRythme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating rythme data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/rythme-theme
  static async getRythmeTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getRythmeTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getRythmeTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching rythme theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/rythme-theme
  static async updateRythmeTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveRythmeTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Rythme theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRythmeTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating rythme theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/reading-advice
  static async getReadingAdvice() {
    try {
      const advice = await SurLesPasBouddhaTripModel.getReadingAdvice();
      return NextResponse.json({
        success: true,
        data: advice
      });
    } catch (error) {
      console.error('Controller error in getReadingAdvice:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching reading advice data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/reading-advice
  static async updateReadingAdvice(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveReadingAdvice(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Reading advice section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateReadingAdvice:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating reading advice data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/reading-advice-theme
  static async getReadingAdviceTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getReadingAdviceTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getReadingAdviceTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching reading advice theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/reading-advice-theme
  static async updateReadingAdviceTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveReadingAdviceTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Reading advice theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateReadingAdviceTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating reading advice theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/programme
  static async getProgramme() {
    try {
      const programme = await SurLesPasBouddhaTripModel.getProgramme();
      return NextResponse.json({
        success: true,
        data: programme
      });
    } catch (error) {
      console.error('Controller error in getProgramme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching programme data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/programme
  static async updateProgramme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveProgramme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Programme section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateProgramme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating programme data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/programme-theme
  static async getProgrammeTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getProgrammeTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getProgrammeTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching programme theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/programme-theme
  static async updateProgrammeTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveProgrammeTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Programme theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateProgrammeTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating programme theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/organisation
  static async getOrganisation() {
    try {
      const org = await SurLesPasBouddhaTripModel.getOrganisation();
      return NextResponse.json({
        success: true,
        data: org
      });
    } catch (error) {
      console.error('Controller error in getOrganisation:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching organisation data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/organisation
  static async updateOrganisation(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveOrganisation(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Organisation section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateOrganisation:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating organisation data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/organisation-theme
  static async getOrganisationTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getOrganisationTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getOrganisationTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching organisation theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/organisation-theme
  static async updateOrganisationTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveOrganisationTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Organisation theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateOrganisationTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating organisation theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/logistics
  static async getLogistics() {
    try {
      const logistics = await SurLesPasBouddhaTripModel.getLogistics();
      return NextResponse.json({
        success: true,
        data: logistics
      });
    } catch (error) {
      console.error('Controller error in getLogistics:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching logistics data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/logistics
  static async updateLogistics(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveLogistics(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Logistics section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateLogistics:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating logistics data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/logistics-theme
  static async getLogisticsTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getLogisticsTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getLogisticsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching logistics theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/logistics-theme
  static async updateLogisticsTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveLogisticsTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Logistics theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateLogisticsTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating logistics theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/faq
  static async getFaq() {
    try {
      const faq = await SurLesPasBouddhaTripModel.getFaq();
      return NextResponse.json({
        success: true,
        data: faq
      });
    } catch (error) {
      console.error('Controller error in getFaq:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching FAQ data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/faq
  static async updateFaq(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveFaq(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'FAQ section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateFaq:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating FAQ data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/faq-theme
  static async getFaqTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getFaqTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getFaqTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching FAQ theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/faq-theme
  static async updateFaqTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveFaqTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'FAQ theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateFaqTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating FAQ theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/related-journeys
  static async getRelatedJourneys() {
    try {
      const journeys = await SurLesPasBouddhaTripModel.getRelatedJourneys();
      return NextResponse.json({
        success: true,
        data: journeys
      });
    } catch (error) {
      console.error('Controller error in getRelatedJourneys:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching related journeys data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/related-journeys
  static async updateRelatedJourneys(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveRelatedJourneys(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Related journeys section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRelatedJourneys:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating related journeys data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/related-journeys-theme
  static async getRelatedJourneysTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getRelatedJourneysTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getRelatedJourneysTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching related journeys theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/related-journeys-theme
  static async updateRelatedJourneysTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveRelatedJourneysTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Related journeys theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateRelatedJourneysTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating related journeys theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/cta
  static async getCta() {
    try {
      const cta = await SurLesPasBouddhaTripModel.getCta();
      return NextResponse.json({
        success: true,
        data: cta
      });
    } catch (error) {
      console.error('Controller error in getCta:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching CTA data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/cta
  static async updateCta(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveCta(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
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
        { success: false, message: 'Server error updating CTA data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/cta-theme
  static async getCtaTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getCtaTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getCtaTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching CTA theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/cta-theme
  static async updateCtaTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveCtaTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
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
        { success: false, message: 'Server error updating CTA theme' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/why-indeora
  static async getWhyIndeora() {
    try {
      const why = await SurLesPasBouddhaTripModel.getWhyIndeora();
      return NextResponse.json({
        success: true,
        data: why
      });
    } catch (error) {
      console.error('Controller error in getWhyIndeora:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching Why Indeora data' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/why-indeora
  static async updateWhyIndeora(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveWhyIndeora(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Why Indeora section updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateWhyIndeora:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating Why Indeora data' },
        { status: 500 }
      );
    }
  }

  // GET /api/admin/sur-les-pas-bouddha/why-indeora-theme
  static async getWhyIndeoraTheme() {
    try {
      const theme = await SurLesPasBouddhaTripModel.getWhyIndeoraTheme();
      return NextResponse.json({
        success: true,
        data: theme
      });
    } catch (error) {
      console.error('Controller error in getWhyIndeoraTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error fetching Why Indeora theme' },
        { status: 500 }
      );
    }
  }

  // POST /api/admin/sur-les-pas-bouddha/why-indeora-theme
  static async updateWhyIndeoraTheme(request) {
    try {
      const body = await request.json();
      if (!body) {
        return NextResponse.json(
          { success: false, message: 'Invalid payload' },
          { status: 400 }
        );
      }

      await SurLesPasBouddhaTripModel.saveWhyIndeoraTheme(body);

      try {
        revalidatePath('/sur-les-pas-bouddha');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: 'Why Indeora theme updated successfully',
        data: body
      });
    } catch (error) {
      console.error('Controller error in updateWhyIndeoraTheme:', error);
      return NextResponse.json(
        { success: false, message: 'Server error updating Why Indeora theme' },
        { status: 500 }
      );
    }
  }
}

export default SurLesPasBouddhaAdminController;
