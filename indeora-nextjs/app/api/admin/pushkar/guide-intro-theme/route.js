import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getGuideIntroTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateGuideIntroTheme(request);
}

