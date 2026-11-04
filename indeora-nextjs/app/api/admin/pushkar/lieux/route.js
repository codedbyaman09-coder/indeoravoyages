import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getLieux();
}

export async function POST(request) {
  return await PushkarAdminController.updateLieux(request);
}
