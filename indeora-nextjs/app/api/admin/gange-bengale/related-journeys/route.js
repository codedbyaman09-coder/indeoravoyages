import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateRelatedJourneys(request);
}
