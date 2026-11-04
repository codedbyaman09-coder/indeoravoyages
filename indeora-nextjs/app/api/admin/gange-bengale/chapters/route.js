import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getChapters();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateChapters(request);
}
