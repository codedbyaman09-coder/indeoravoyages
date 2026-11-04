import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getReperesTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateReperesTheme(request);
}
