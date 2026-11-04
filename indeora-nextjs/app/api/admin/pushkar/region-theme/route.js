import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getRegionTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateRegionTheme(request);
}
