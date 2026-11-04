import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateProgrammeTheme(request);
}
