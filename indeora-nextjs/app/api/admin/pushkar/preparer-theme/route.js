import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getPreparerTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updatePreparerTheme(request);
}
