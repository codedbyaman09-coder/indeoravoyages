import { PushkarAdminController } from '../../../../../backend/controllers/pushkarController.js';

export async function GET() {
  return await PushkarAdminController.getPostageTheme();
}

export async function POST(request) {
  return await PushkarAdminController.updatePostageTheme(request);
}
