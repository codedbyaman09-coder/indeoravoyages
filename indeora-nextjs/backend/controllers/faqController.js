import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import FaqModel from '../models/Faq.js';

export class FaqAdminController {
  // ==========================================
  // COMMON CONTROLLER HELPERS
  // ==========================================
  static async fetchSection(method, errorMessage) {
    try {
      const data = await FaqModel[method]();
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

      await FaqModel[method](body);

      try {
        revalidatePath('/faq');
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
  { name: 'Hero', fetch: 'hero data', update: 'hero data', success: 'Section Hero mise à jour avec succès' },
  { name: 'Questions', fetch: 'questions data', update: 'questions data', success: 'Questions FAQ mises à jour avec succès' },
  { name: 'Cta', fetch: 'cta data', update: 'cta data', success: 'Section CTA mise à jour avec succès' },
  { name: 'SecondFaq', fetch: 'second faq data', update: 'second faq data', success: 'Deuxième section FAQ mise à jour avec succès' },
  { name: 'Why', fetch: 'why data', update: 'why data', success: 'Section Pourquoi voyager mise à jour avec succès' }
];

for (const section of sections) {
  const { name, fetch, update, success } = section;

  FaqAdminController[`get${name}`] = async function () {
    return this.fetchSection(`get${name}`, `Server error fetching ${fetch}`);
  };

  FaqAdminController[`update${name}`] = async function (request) {
    return this.updateSection(request, `save${name}`, success, `Server error updating ${update}`);
  };

  FaqAdminController[`get${name}Theme`] = async function () {
    return this.fetchSection(`get${name}Theme`, `Server error fetching ${name.toLowerCase()} theme`);
  };

  FaqAdminController[`update${name}Theme`] = async function (request) {
    return this.updateSection(
      request,
      `save${name}Theme`,
      `Thème ${name.toLowerCase()} mis à jour avec succès`,
      `Server error updating ${name.toLowerCase()} theme`
    );
  };
}

export default FaqAdminController;

