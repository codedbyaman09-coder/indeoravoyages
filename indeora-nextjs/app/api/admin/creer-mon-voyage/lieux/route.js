import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getLieux();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateLieux(request);
}
