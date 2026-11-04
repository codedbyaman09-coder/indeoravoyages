import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getCtaTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateCtaTheme(request);
}
