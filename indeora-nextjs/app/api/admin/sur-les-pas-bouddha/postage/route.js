import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getPostage();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updatePostage(request);
}
