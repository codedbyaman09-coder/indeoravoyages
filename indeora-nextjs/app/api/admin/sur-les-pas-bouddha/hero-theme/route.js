import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getHeroTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateHeroTheme(request);
}
