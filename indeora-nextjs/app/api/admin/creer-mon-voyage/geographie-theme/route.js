import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateGeographieTheme(request);
}
