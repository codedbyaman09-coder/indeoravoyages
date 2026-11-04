import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getNavTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateNavTheme(request);
}
