import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getHero();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateHero(request);
}
