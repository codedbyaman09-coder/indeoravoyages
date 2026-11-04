import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateVieLocaleTheme(request);
}
