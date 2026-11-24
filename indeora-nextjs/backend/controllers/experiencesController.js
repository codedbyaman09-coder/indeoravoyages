import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import ExperiencesModel from '../models/Experiences.js';

export class ExperiencesAdminController {
  static async fetchSection(method, errorMessage) {
    try {
      const data = await ExperiencesModel[method]();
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

      await ExperiencesModel[method](body);

      try {
        revalidatePath('/experiences');
      } catch (err) {
        console.error('Revalidation error:', err);
      }

      return NextResponse.json({
        success: true,
        message: successMessage
      });
    } catch (error) {
      console.error(`Controller update error in ${method}:`, error);
      return NextResponse.json(
        {
          success: false,
          message: errorMessage
        },
        { status: 500 }
      );
    }
  }

  // Hero
  static async getHero() {
    return this.fetchSection('getHero', 'Failed to fetch hero content');
  }
  static async updateHero(request) {
    return this.updateSection(request, 'saveHero', 'Hero content updated successfully', 'Failed to update hero content');
  }
  static async getHeroTheme() {
    return this.fetchSection('getHeroTheme', 'Failed to fetch hero theme');
  }
  static async updateHeroTheme(request) {
    return this.updateSection(request, 'saveHeroTheme', 'Hero theme updated successfully', 'Failed to update hero theme');
  }

  // Postage
  static async getPostage() {
    return this.fetchSection('getPostage', 'Failed to fetch postage content');
  }
  static async updatePostage(request) {
    return this.updateSection(request, 'savePostage', 'Postage content updated successfully', 'Failed to update postage content');
  }
  static async getPostageTheme() {
    return this.fetchSection('getPostageTheme', 'Failed to fetch postage theme');
  }
  static async updatePostageTheme(request) {
    return this.updateSection(request, 'savePostageTheme', 'Postage theme updated successfully', 'Failed to update postage theme');
  }

  // Cards
  static async getCards() {
    return this.fetchSection('getCards', 'Failed to fetch cards content');
  }
  static async updateCards(request) {
    return this.updateSection(request, 'saveCards', 'Cards content updated successfully', 'Failed to update cards content');
  }
  static async getCardsTheme() {
    return this.fetchSection('getCardsTheme', 'Failed to fetch cards theme');
  }
  static async updateCardsTheme(request) {
    return this.updateSection(request, 'saveCardsTheme', 'Cards theme updated successfully', 'Failed to update cards theme');
  }

  // CTA
  static async getCta() {
    return this.fetchSection('getCta', 'Failed to fetch CTA content');
  }
  static async updateCta(request) {
    return this.updateSection(request, 'saveCta', 'CTA content updated successfully', 'Failed to update CTA content');
  }
  static async getCtaTheme() {
    return this.fetchSection('getCtaTheme', 'Failed to fetch CTA theme');
  }
  static async updateCtaTheme(request) {
    return this.updateSection(request, 'saveCtaTheme', 'CTA theme updated successfully', 'Failed to update CTA theme');
  }

  // Why
  static async getWhy() {
    return this.fetchSection('getWhy', 'Failed to fetch why content');
  }
  static async updateWhy(request) {
    return this.updateSection(request, 'saveWhy', 'Why content updated successfully', 'Failed to update why content');
  }
  static async getWhyTheme() {
    return this.fetchSection('getWhyTheme', 'Failed to fetch why theme');
  }
  static async updateWhyTheme(request) {
    return this.updateSection(request, 'saveWhyTheme', 'Why theme updated successfully', 'Failed to update why theme');
  }
}

export default ExperiencesAdminController;

