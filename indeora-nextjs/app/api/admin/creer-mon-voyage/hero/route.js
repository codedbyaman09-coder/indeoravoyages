import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getHero();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateHero(request);
}
