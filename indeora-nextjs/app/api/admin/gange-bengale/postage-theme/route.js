import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getPostageTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updatePostageTheme(request);
}
