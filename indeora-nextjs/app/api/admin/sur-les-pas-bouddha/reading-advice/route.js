import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateReadingAdvice(request);
}

