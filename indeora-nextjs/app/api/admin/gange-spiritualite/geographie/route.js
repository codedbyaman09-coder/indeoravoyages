import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getGeographie();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateGeographie(request);
}
