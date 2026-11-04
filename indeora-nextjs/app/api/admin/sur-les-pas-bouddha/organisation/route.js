import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getOrganisation();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateOrganisation(request);
}
