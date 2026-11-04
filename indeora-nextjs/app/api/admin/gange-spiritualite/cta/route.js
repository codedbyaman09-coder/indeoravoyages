import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getCta();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateCta(request);
}
