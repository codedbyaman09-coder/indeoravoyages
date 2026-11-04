import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateRythmeTheme(request);
}
