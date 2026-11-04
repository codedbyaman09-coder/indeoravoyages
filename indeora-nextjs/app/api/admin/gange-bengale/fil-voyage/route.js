import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getFilVoyage();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateFilVoyage(request);
}
