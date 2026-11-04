import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getPreparer();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updatePreparer(request);
}
