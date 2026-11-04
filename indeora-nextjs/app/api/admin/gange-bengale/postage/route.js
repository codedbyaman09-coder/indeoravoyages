import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getPostage();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updatePostage(request);
}
