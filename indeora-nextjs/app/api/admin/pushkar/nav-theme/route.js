import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getNavTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateNavTheme(request);
}
