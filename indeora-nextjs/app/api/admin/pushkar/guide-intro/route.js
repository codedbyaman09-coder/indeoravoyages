import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getGuideIntro();
}

export async function POST(request) {
  return await PushkarAdminController.updateGuideIntro(request);
}
