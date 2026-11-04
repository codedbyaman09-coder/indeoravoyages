import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getRegionsTheme();
}

export async function POST(request) {
  return await VoyagesAdminController.updateRegionsTheme(request);
}
