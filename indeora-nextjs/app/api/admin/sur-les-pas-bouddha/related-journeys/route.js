import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateRelatedJourneys(request);
}
