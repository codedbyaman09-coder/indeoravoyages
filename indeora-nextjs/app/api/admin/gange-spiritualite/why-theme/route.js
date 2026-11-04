import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getWhyTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateWhyTheme(request);
}
