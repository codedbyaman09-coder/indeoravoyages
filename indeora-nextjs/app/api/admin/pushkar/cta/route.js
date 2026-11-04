import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getCta();
}

export async function POST(request) {
  return await PushkarAdminController.updateCta(request);
}
