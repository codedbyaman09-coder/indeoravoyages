import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getNav();
}

export async function POST(request) {
  return await PushkarAdminController.updateNav(request);
}
