import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getVieLocale();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateVieLocale(request);
}
