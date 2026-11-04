import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateRelatedJourneysTheme(request);
}
