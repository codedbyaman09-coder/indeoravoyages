import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getPostage();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updatePostage(request);
}
