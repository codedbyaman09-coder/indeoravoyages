import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getRegion();
}

export async function POST(request) {
  return await PushkarAdminController.updateRegion(request);
}
