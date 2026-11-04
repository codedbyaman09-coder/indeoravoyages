import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getHeroTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateHeroTheme(request);
}
