import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getHighlights();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateHighlights(request);
}
