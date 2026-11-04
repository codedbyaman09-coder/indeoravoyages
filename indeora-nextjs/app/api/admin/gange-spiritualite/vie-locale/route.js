import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getVieLocale();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateVieLocale(request);
}
