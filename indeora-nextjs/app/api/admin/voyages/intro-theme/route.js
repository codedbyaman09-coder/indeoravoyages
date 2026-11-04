import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getIntroTheme();
}

export async function POST(request) {
  return await VoyagesAdminController.updateIntroTheme(request);
}
