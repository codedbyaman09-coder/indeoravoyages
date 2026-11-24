import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import SaveursIndeModel from '../models/SaveursInde.js';

export class SaveursIndeAdminController {
  static async fetchSection(method, errorMessage) {
    try {
      const data = await SaveursIndeModel[method]();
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

      await SaveursIndeModel[method](body);

      try {
        revalidatePath('/saveurs-inde');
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

  static async getHero() {
    return this.fetchSection('getHero', 'Failed to retrieve hero data');
  }

  static async updateHero(request) {
    return this.updateSection(
      request,
      'saveHero',
      'Hero section saved successfully',
      'Failed to update hero section'
    );
  }

  static async getHeroTheme() {
    return this.fetchSection('getHeroTheme', 'Failed to retrieve hero theme');
  }

  static async updateHeroTheme(request) {
    return this.updateSection(
      request,
      'saveHeroTheme',
      'Hero theme saved successfully',
      'Failed to update hero theme'
    );
  }

  static async getPostage() {
    return this.fetchSection('getPostage', 'Failed to retrieve postage data');
  }

  static async updatePostage(request) {
    return this.updateSection(
      request,
      'savePostage',
      'Postage section saved successfully',
      'Failed to update postage section'
    );
  }

  static async getStory() {
    return this.fetchSection('getStory', 'Failed to retrieve story data');
  }

  static async updateStory(request) {
    return this.updateSection(
      request,
      'saveStory',
      'Story section saved successfully',
      'Failed to update story section'
    );
  }

  static async getCta() {
    return this.fetchSection('getCta', 'Failed to retrieve cta data');
  }

  static async updateCta(request) {
    return this.updateSection(
      request,
      'saveCta',
      'CTA section saved successfully',
      'Failed to update cta section'
    );
  }

  static async getWhy() {
    return this.fetchSection('getWhy', 'Failed to retrieve why data');
  }

  static async updateWhy(request) {
    return this.updateSection(
      request,
      'saveWhy',
      'Why section saved successfully',
      'Failed to update why section'
    );
  }

  static async getAll() {
    try {
      const data = await SaveursIndeModel.getAll();
      return NextResponse.json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Controller error in getAll:', error);
      return NextResponse.json(
        {
          success: false,
          message: 'Failed to retrieve all data'
        },
        { status: 500 }
      );
    }
  }
}

