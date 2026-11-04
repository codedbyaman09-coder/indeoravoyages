import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getRegionTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateRegionTheme(request);
}
