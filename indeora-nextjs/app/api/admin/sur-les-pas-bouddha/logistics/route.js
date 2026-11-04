import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getLogistics();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateLogistics(request);
}
