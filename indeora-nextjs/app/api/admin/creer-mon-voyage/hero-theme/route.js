import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getHeroTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateHeroTheme(request);
}
