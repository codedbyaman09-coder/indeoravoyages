import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateVieLocaleTheme(request);
}
