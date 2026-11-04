import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getSaveurs();
}

export async function POST(request) {
  return await PushkarAdminController.updateSaveurs(request);
}
