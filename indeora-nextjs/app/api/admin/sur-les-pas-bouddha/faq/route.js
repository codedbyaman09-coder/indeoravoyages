import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getFaq();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateFaq(request);
}
