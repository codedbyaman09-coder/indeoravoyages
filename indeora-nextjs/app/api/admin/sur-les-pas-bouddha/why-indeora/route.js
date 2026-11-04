import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateWhyIndeora(request);
}
