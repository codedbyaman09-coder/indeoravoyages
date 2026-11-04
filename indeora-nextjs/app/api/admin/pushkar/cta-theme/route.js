import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getCtaTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateCtaTheme(request);
}
