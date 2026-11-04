import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getHeroTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateHeroTheme(request);
}
