import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateRelatedJourneysTheme(request);
}
