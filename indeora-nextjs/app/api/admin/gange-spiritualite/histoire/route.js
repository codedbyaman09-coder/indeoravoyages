import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getHistoire();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateHistoire(request);
}
