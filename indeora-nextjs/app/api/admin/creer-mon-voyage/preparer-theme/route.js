import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updatePreparerTheme(request);
}
