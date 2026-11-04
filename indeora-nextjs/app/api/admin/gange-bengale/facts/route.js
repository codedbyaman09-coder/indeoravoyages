import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getFacts();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateFacts(request);
}
