import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateHighlightsTheme(request);
}
