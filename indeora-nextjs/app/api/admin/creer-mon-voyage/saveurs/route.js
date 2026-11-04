import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getSaveurs();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateSaveurs(request);
}
