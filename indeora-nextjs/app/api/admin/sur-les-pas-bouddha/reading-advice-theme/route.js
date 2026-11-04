import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateReadingAdviceTheme(request);
}
