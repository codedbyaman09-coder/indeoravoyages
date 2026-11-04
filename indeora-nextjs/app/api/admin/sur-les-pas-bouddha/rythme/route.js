import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getRythme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateRythme(request);
}
