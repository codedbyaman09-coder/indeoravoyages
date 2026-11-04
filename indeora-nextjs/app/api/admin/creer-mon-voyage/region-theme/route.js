import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getRegionTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateRegionTheme(request);
}
