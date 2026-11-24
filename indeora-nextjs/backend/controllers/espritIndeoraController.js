import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import EspritIndeoraModel from '../models/EspritIndeora.js';

export class EspritIndeoraAdminController {
  static async fetchSection(method, errorMessage) {
    try {
      const data = await EspritIndeoraModel[method]();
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

      await EspritIndeoraModel[method](body);

      try {
        revalidatePath('/esprit-indeora');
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

  // Nav
  static async getNav() {
    return this.fetchSection('getNav', 'Failed to fetch nav content');
  }
  static async updateNav(request) {
    return this.updateSection(request, 'saveNav', 'Nav content updated successfully', 'Failed to update nav content');
  }
  static async getNavTheme() {
    return this.fetchSection('getNavTheme', 'Failed to fetch nav theme');
  }
  static async updateNavTheme(request) {
    return this.updateSection(request, 'saveNavTheme', 'Nav theme updated successfully', 'Failed to update nav theme');
  }

  // Stories
  static async getStories() {
    return this.fetchSection('getStories', 'Failed to fetch stories content');
  }
  static async updateStories(request) {
    return this.updateSection(request, 'saveStories', 'Stories content updated successfully', 'Failed to update stories content');
  }
  static async getStoriesTheme() {
    return this.fetchSection('getStoriesTheme', 'Failed to fetch stories theme');
  }
  static async updateStoriesTheme(request) {
    return this.updateSection(request, 'saveStoriesTheme', 'Stories theme updated successfully', 'Failed to update stories theme');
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

export default EspritIndeoraAdminController;
