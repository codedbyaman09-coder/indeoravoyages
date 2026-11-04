import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updatePreparerTheme(request);
}
