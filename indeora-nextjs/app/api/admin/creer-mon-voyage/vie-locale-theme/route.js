import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateVieLocaleTheme(request);
}
