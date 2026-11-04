import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getHeroTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateHeroTheme(request);
}
