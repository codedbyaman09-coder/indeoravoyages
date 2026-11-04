import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getChapters();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateChapters(request);
}
