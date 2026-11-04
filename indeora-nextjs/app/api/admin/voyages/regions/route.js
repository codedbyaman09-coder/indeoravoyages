import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getRegions();
}

export async function POST(request) {
  return await VoyagesAdminController.updateRegions(request);
}
