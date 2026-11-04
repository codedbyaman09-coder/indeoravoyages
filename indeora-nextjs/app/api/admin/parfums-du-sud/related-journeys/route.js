import { ParfumsDuSudAdminController } from '../../../../../backend/controllers/parfumsDuSudController.js';

export async function GET() {
  return await ParfumsDuSudAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await ParfumsDuSudAdminController.updateRelatedJourneys(request);
}
