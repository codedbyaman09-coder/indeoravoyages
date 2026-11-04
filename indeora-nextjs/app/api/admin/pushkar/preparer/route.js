import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getPreparer();
}

export async function POST(request) {
  return await PushkarAdminController.updatePreparer(request);
}
