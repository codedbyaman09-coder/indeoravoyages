import { VoyagesAdminController } from '../../../../../backend/controllers/voyagesController.js';

export async function GET() {
  return await VoyagesAdminController.getShowcaseTheme();
}

export async function POST(request) {
  return await VoyagesAdminController.updateShowcaseTheme(request);
}
