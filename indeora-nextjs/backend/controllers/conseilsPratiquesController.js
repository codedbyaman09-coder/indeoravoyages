import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import ConseilsPratiquesModel from '../models/ConseilsPratiques.js';

export class ConseilsPratiquesAdminController {
  // ==========================================
  // COMMON CONTROLLER HELPERS
  // ==========================================
  static async fetchSection(method, errorMessage) {
    try {
      const data = await ConseilsPratiquesModel[method]();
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

      await ConseilsPratiquesModel[method](body);

      try {
        revalidatePath('/conseils-pratiques');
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
}

// ==========================================
// ALL SECTIONS REGISTRATION
// ==========================================
const sections = [
  { name: 'Hero', fetch: 'hero data', update: 'hero data', success: 'Hero section updated successfully' },
  { name: 'Postage', fetch: 'postage data', update: 'postage data', success: 'Postage section updated successfully' },
  { name: 'Nav', fetch: 'nav data', update: 'nav data', success: 'Navigation links updated successfully', themeSuccess: 'Navigation theme updated successfully' },
  { name: 'Chapters', fetch: 'chapters data', update: 'chapters data', success: 'Chapters updated successfully' },
  { name: 'Next', fetch: 'next section data', update: 'next section data', success: 'Next section updated successfully' },
  { name: 'Why', fetch: 'why data', update: 'why data', success: 'Why section updated successfully' }
];

for (const section of sections) {
  const { name, fetch, update, success, themeSuccess } = section;

  ConseilsPratiquesAdminController[`get${name}`] = async function () {
    return this.fetchSection(`get${name}`, `Server error fetching ${fetch}`);
  };

  ConseilsPratiquesAdminController[`update${name}`] = async function (request) {
    return this.updateSection(request, `save${name}`, success, `Server error updating ${update}`);
  };

  ConseilsPratiquesAdminController[`get${name}Theme`] = async function () {
    const themeLabel = name === 'Nav' ? 'nav' : name.toLowerCase();
    return this.fetchSection(`get${name}Theme`, `Server error fetching ${themeLabel} theme`);
  };

  ConseilsPratiquesAdminController[`update${name}Theme`] = async function (request) {
    const themeLabel = name === 'Nav' ? 'nav' : name.toLowerCase();
    return this.updateSection(
      request,
      `save${name}Theme`,
      themeSuccess || `${name} theme updated successfully`,
      `Server error updating ${themeLabel} theme`
    );
  };
}

export default ConseilsPratiquesAdminController;
