import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateWhyIndeoraTheme(request);
}
