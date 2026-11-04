import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getHeroTheme();
}

export async function POST(request) {
  return await VoyagesAdminController.updateHeroTheme(request);
}
