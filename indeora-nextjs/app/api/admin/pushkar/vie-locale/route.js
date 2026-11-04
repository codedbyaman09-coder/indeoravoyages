import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getVieLocale();
}

export async function POST(request) {
  return await PushkarAdminController.updateVieLocale(request);
}
