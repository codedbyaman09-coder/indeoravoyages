import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getFactsTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateFactsTheme(request);
}
