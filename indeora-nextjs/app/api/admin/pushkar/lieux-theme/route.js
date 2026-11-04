import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getLieuxTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateLieuxTheme(request);
}
