import { CreerMonVoyageAdminController } from '../../../../../backend/controllers/creerMonVoyageController.js';

export async function GET() {
  return await CreerMonVoyageAdminController.getCta();
}

export async function POST(request) {
  return await CreerMonVoyageAdminController.updateCta(request);
}
