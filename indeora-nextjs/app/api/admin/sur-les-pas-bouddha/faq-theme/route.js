import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getFaqTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateFaqTheme(request);
}
