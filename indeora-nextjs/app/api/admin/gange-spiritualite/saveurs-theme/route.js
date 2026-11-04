import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateSaveursTheme(request);
}
