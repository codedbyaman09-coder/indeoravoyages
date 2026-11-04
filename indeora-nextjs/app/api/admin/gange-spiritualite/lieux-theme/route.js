import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateLieuxTheme(request);
}
