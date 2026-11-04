import { BaisakhiAdminController } from '../../../../../backend/controllers/baisakhiController.js';

export async function GET() {
  return await BaisakhiAdminController.getHeroTheme();
}

export async function POST(request) {
  return await BaisakhiAdminController.updateHeroTheme(request);
}
