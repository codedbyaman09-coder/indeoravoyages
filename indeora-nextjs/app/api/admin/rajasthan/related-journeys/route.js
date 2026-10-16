import { RajasthanAdminController } from '../../../../../backend/controllers/rajasthanController.js';

export async function GET() {
  return await RajasthanAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await RajasthanAdminController.updateRelatedJourneys(request);
}
