import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getSaveursTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateSaveursTheme(request);
}
