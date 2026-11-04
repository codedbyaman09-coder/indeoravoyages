import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getFactsTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateFactsTheme(request);
}
