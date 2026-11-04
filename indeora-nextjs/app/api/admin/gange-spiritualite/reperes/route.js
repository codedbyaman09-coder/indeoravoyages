import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getReperes();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateReperes(request);
}
