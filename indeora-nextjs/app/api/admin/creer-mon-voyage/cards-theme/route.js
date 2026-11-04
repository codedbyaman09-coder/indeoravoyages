import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getCardsTheme();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateCardsTheme(request);
}
