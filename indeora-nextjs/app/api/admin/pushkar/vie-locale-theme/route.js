import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getVieLocaleTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updateVieLocaleTheme(request);
}
