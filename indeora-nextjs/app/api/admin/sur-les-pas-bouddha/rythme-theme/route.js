import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateRythmeTheme(request);
}
