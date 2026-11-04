import { GangeBengaleAdminController } from '../../../../../backend/controllers/gangeBengaleController.js';

export async function GET() {
  return await GangeBengaleAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await GangeBengaleAdminController.updateWhyIndeoraTheme(request);
}
