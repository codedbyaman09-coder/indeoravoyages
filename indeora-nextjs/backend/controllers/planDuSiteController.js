import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import PlanDuSiteModel from '../models/PlanDuSite.js';

export class PlanDuSiteAdminController {
  // ==========================================
  // COMMON CONTROLLER HELPERS
  // ==========================================
  static async fetchSection(method, errorMessage) {
    try {
      const data = await PlanDuSiteModel[method]();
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

      await PlanDuSiteModel[method](body);

      try {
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
}

// ==========================================
// ALL SECTIONS REGISTRATION
// ==========================================
const sections = [
  { name: 'Hero', fetch: 'hero data', update: 'hero data', success: 'Section Hero mise à jour avec succès' },
  { name: 'Links', fetch: 'links data', update: 'links data', success: 'Liens du plan du site mis à jour avec succès' },
  { name: 'Why', fetch: 'why data', update: 'why data', success: 'Section Pourquoi voyager mise à jour avec succès' }
];

for (const section of sections) {
  const { name, fetch, update, success } = section;

  PlanDuSiteAdminController[`get${name}`] = async function () {
    return this.fetchSection(`get${name}`, `Server error fetching ${fetch}`);
  };

  PlanDuSiteAdminController[`update${name}`] = async function (request) {
    return this.updateSection(request, `save${name}`, success, `Server error updating ${update}`);
  };

  PlanDuSiteAdminController[`get${name}Theme`] = async function () {
    return this.fetchSection(`get${name}Theme`, `Server error fetching ${name.toLowerCase()} theme`);
  };

  PlanDuSiteAdminController[`update${name}Theme`] = async function (request) {
    return this.updateSection(
      request,
      `save${name}Theme`,
      `Thème ${name.toLowerCase()} mis à jour avec succès`,
      `Server error updating ${name.toLowerCase()} theme`
    );
  };
}

export default PlanDuSiteAdminController;

