import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateSaveursTheme(request);
}
