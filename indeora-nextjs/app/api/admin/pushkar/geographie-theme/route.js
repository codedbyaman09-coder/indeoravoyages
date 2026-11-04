import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getGeographieTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateGeographieTheme(request);
}
