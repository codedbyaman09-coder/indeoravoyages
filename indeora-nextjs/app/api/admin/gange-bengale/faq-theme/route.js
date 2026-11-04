import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getFaqTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateFaqTheme(request);
}
