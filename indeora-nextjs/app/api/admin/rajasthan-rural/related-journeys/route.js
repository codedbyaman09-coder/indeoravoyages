import { RajasthanRuralAdminController } from '../../../../../backend/controllers/rajasthanRuralController.js';

export async function GET() {
  return await RajasthanRuralAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await RajasthanRuralAdminController.updateRelatedJourneys(request);
}
