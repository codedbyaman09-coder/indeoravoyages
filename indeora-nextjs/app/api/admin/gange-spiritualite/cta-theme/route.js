import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getCtaTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updateCtaTheme(request);
}
