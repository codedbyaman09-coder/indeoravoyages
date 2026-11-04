import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getWhy();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateWhy(request);
}
