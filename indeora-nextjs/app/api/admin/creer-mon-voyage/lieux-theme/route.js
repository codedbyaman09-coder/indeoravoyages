import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateLieuxTheme(request);
}
