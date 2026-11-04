
import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import CerfsVolantsModel from '../models/CerfsVolants.js';

export class CerfsVolantsAdminController {
  // ==========================================
  // COMMON CONTROLLER HELPERS
  // ==========================================

  static async fetchSection(method, errorMessage) {
    try {
      const data = await CerfsVolantsModel[method]();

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

  static async updateSection(
    request,
    method,
    successMessage,
    errorMessage
  ) {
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

      await CerfsVolantsModel[method](body);

      try {
        revalidatePath('/cerfs-volants');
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
// ALL 15 SECTIONS
// ==========================================

const sections = [
  {
    name: 'Hero',
    fetch: 'hero data',
    update: 'hero data',
    success: 'Hero section updated successfully'
  },
  {
    name: 'Postage',
    fetch: 'postage data',
    update: 'postage data',
    success: 'Postage section updated successfully'
  },
  {
    name: 'GuideIntro',
    fetch: 'guide intro data',
    update: 'guide intro data',
    success: 'Guide intro updated successfully'
  },
  {
    name: 'Nav',
    fetch: 'nav data',
    update: 'nav data',
    success: 'Navigation links updated successfully',
    themeSuccess: 'Navigation theme updated successfully'
  },
  {
    name: 'Region',
    fetch: 'region data',
    update: 'region data',
    success: 'Region section updated successfully'
  },
  {
    name: 'Geographie',
    fetch: 'geographie data',
    update: 'geographie data',
    success: 'Geographie section updated successfully'
  },
  {
    name: 'Histoire',
    fetch: 'histoire data',
    update: 'histoire data',
    success: 'Histoire section updated successfully'
  },
  {
    name: 'Lieux',
    fetch: 'lieux data',
    update: 'lieux data',
    success: 'Lieux section updated successfully'
  },
  {
    name: 'TripsHeader',
    fetch: 'trips header data',
    update: 'trips header data',
    success: 'Trips header updated successfully'
  },
  {
    name: 'Saveurs',
    fetch: 'saveurs data',
    update: 'saveurs data',
    success: 'Saveurs section updated successfully'
  },
  {
    name: 'VieLocale',
    fetch: 'vie locale data',
    update: 'vie locale data',
    success: 'Vie locale section updated successfully'
  },
  {
    name: 'Preparer',
    fetch: 'preparer data',
    update: 'preparer data',
    success: 'Preparer section updated successfully'
  },
  {
    name: 'Reperes',
    fetch: 'reperes data',
    update: 'reperes data',
    success: 'Reperes section updated successfully'
  },
  {
    name: 'Cards',
    fetch: 'cards data',
    update: 'cards data',
    success: 'Cards updated successfully'
  },
  {
    name: 'Cta',
    fetch: 'cta data',
    update: 'cta data',
    success: 'CTA section updated successfully'
  },
  {
    name: 'Why',
    fetch: 'why data',
    update: 'why data',
    success: 'Why section updated successfully'
  },
  {
    name: 'Articles',
    fetch: 'articles data',
    update: 'articles data',
    success: 'Articles section updated successfully'
  }
];

// ==========================================
// REGISTER CONTENT AND THEME METHODS
// ==========================================

for (const section of sections) {
  const {
    name,
    fetch,
    update,
    success,
    themeSuccess
  } = section;

  // GET SECTION
  CerfsVolantsAdminController[`get${name}`] =
    async function () {
      return this.fetchSection(
        `get${name}`,
        `Server error fetching ${fetch}`
      );
    };

  // UPDATE SECTION
  CerfsVolantsAdminController[`update${name}`] =
    async function (request) {
      return this.updateSection(
        request,
        `save${name}`,
        success,
        `Server error updating ${update}`
      );
    };

  // GET SECTION THEME
  CerfsVolantsAdminController[`get${name}Theme`] =
    async function () {
      const themeLabel =
        name === 'Nav'
          ? 'nav'
          : name === 'TripsHeader'
            ? 'trips header'
            : name === 'VieLocale'
              ? 'vie locale'
              : name.toLowerCase();

      return this.fetchSection(
        `get${name}Theme`,
        `Server error fetching ${themeLabel} theme`
      );
    };

  // UPDATE SECTION THEME
  CerfsVolantsAdminController[`update${name}Theme`] =
    async function (request) {
      const themeLabel =
        name === 'Nav'
          ? 'nav'
          : name === 'TripsHeader'
            ? 'trips header'
            : name === 'VieLocale'
              ? 'vie locale'
              : name.toLowerCase();

      const label =
        themeLabel === 'nav'
          ? 'Navigation'
          : themeLabel === 'cta'
            ? 'CTA'
            : themeLabel === 'trips header'
              ? 'Trips header'
              : themeLabel.charAt(0).toUpperCase() +
                themeLabel.slice(1);

      return this.updateSection(
        request,
        `save${name}Theme`,
        themeSuccess ||
          `${label} theme updated successfully`,
        `Server error updating ${themeLabel} theme`
      );
    };
}

export default CerfsVolantsAdminController;
