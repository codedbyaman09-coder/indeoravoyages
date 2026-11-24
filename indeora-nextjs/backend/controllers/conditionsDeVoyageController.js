import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import ConditionsDeVoyageModel from '../models/ConditionsDeVoyage.js';

export class ConditionsDeVoyageAdminController {
  // ==========================================
  // COMMON CONTROLLER HELPERS
  // ==========================================
  static async fetchSection(method, errorMessage) {
    try {
      const data = await ConditionsDeVoyageModel[method]();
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

      await ConditionsDeVoyageModel[method](body);

      try {
        revalidatePath('/conditions-de-voyage');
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
  { name: 'Opening', fetch: 'opening data', update: 'opening data', success: 'Section Ouverture mise à jour avec succès' },
  { name: 'Nav', fetch: 'nav data', update: 'nav data', success: 'Sommaire mis à jour avec succès' },
  { name: 'Chapters', fetch: 'chapters data', update: 'chapters data', success: 'Chapitres mis à jour avec succès' },
  { name: 'Cta', fetch: 'cta data', update: 'cta data', success: 'Section CTA mise à jour avec succès' },
  { name: 'Why', fetch: 'why data', update: 'why data', success: 'Section Pourquoi voyager mise à jour avec succès' }
];

for (const section of sections) {
  const { name, fetch, update, success } = section;

  ConditionsDeVoyageAdminController[`get${name}`] = async function () {
    return this.fetchSection(`get${name}`, `Server error fetching ${fetch}`);
  };

  ConditionsDeVoyageAdminController[`update${name}`] = async function (request) {
    return this.updateSection(request, `save${name}`, success, `Server error updating ${update}`);
  };

  ConditionsDeVoyageAdminController[`get${name}Theme`] = async function () {
    return this.fetchSection(`get${name}Theme`, `Server error fetching ${name.toLowerCase()} theme`);
  };

  ConditionsDeVoyageAdminController[`update${name}Theme`] = async function (request) {
    return this.updateSection(
      request,
      `save${name}Theme`,
      `Thème ${name.toLowerCase()} mis à jour avec succès`,
      `Server error updating ${name.toLowerCase()} theme`
    );
  };
}

export default ConditionsDeVoyageAdminController;

