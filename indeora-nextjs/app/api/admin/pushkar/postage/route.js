import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getPostage();
}

export async function POST(request) {
  return await PushkarAdminController.updatePostage(request);
}
