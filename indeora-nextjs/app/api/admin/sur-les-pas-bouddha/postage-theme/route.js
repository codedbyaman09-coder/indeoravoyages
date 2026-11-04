import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getPostageTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updatePostageTheme(request);
}
