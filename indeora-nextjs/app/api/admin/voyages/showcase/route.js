import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getShowcase();
}

export async function POST(request) {
  return await VoyagesAdminController.updateShowcase(request);
}
