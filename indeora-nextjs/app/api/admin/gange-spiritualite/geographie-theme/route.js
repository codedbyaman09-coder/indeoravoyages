import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateGeographieTheme(request);
}
