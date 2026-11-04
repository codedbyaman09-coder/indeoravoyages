import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getCards();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateCards(request);
}
