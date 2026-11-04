import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getWhyTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateWhyTheme(request);
}
