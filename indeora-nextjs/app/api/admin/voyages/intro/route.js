import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getIntro();
}

export async function POST(request) {
  return await VoyagesAdminController.updateIntro(request);
}
