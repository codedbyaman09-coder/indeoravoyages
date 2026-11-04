import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getWhyTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateWhyTheme(request);
}
