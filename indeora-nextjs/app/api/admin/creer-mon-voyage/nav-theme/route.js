import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getNavTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateNavTheme(request);
}
