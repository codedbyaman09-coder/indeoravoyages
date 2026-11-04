import { GangeSpiritualiteAdminController } from '../../../../../backend/controllers/gangeSpiritualiteController.js';

export async function GET() {
  return await GangeSpiritualiteAdminController.getPostageTheme();
}

export async function POST(request) {
  return await GangeSpiritualiteAdminController.updatePostageTheme(request);
}
