import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getRythme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateRythme(request);
}
