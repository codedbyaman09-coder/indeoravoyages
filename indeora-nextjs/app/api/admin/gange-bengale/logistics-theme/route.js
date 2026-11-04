import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getLogisticsTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateLogisticsTheme(request);
}
