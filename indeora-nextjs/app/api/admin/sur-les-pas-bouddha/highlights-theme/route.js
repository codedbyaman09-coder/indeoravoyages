import { SurLesPasBouddhaAdminController } from '../../../../../backend/controllers/surLesPasBouddhaController.js';

export async function GET() {
  return await SurLesPasBouddhaAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await SurLesPasBouddhaAdminController.updateHighlightsTheme(request);
}
