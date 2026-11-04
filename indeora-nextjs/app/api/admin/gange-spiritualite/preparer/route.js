import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getPreparer();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updatePreparer(request);
}
