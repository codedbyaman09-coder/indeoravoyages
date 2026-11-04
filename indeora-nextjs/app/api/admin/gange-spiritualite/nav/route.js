import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getNav();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateNav(request);
}
