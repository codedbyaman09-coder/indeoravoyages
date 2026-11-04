import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateOrganisationTheme(request);
}
